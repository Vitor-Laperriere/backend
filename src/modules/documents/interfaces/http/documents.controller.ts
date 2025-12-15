import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  Req,
  Res,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import { JwtAuthGuard } from "../../../auth/infrastructure/security/auth.guard";
import { UploadDocumentUseCase } from "../../application/use-cases/UploadDocument.usecase";
import { ListDocumentsUseCase } from "../../application/use-cases/ListDocuments.usecase";
import { GetDocumentDetailUseCase } from "../../application/use-cases/GetDocumentDetail.usecase";
import { AskLLMUseCase } from "../../application/use-cases/AskLLM.usecase";
import { DownloadDocumentPdfUseCase } from "../../application/use-cases/DownloadDocumentPdf.usecase";
import { AskQuestionHttpDto } from "./dtos/AskQuestion.http.dto";
import type { Request, Response, Express } from "express";
import { Document } from "../../domain/Document";

@Controller("documents")
@UseGuards(JwtAuthGuard)
export class DocumentsController {
  constructor(
    private readonly uploadDocument: UploadDocumentUseCase,
    private readonly listDocuments: ListDocumentsUseCase,
    private readonly getDetail: GetDocumentDetailUseCase,
    private readonly askLLM: AskLLMUseCase,
    private readonly downloadPdf: DownloadDocumentPdfUseCase,
  ) {}

  @Get()
  async list(@Req() req: Request) {
    const user = (req as any).user;
    const docs = await this.listDocuments.execute(user.sub);
    return docs.map((doc) => this.toHttp(doc, req));
  }

  @Post()
  @UseInterceptors(FileInterceptor("file", { storage: memoryStorage() }))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ) {
    const user = (req as any).user;
    return this.uploadDocument.execute({ file, userId: user.sub });
  }

  @Get(":id")
  async detail(@Param("id") id: string, @Req() req: Request) {
    const user = (req as any).user;
    const doc = await this.getDetail.execute(id, user.sub);
    return this.toHttp(doc, req);
  }

  @Post(":id/ask")
  async ask(
    @Param("id") id: string,
    @Body() body: AskQuestionHttpDto,
    @Req() req: Request,
  ) {
    const user = (req as any).user;
    return this.askLLM.execute(id, user.sub, body.question);
  }

  @Get(":id/download")
  async download(@Param("id") id: string, @Res() res: Response, @Req() req: Request) {
    const user = (req as any).user;
    const pdf = await this.downloadPdf.execute(id, user.sub);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=\"${id}.pdf\"`);
    res.send(pdf);
  }

  @Get(":id/file")
  async file(@Param("id") id: string, @Res() res: Response, @Req() req: Request) {
    const user = (req as any).user;
    const document = await this.getDetail.execute(id, user.sub);
    res.sendFile(document.path);
  }

  private toHttp(document: Document, req: Request) {
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    return {
      id: document.id,
      name: document.name,
      status: document.status,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
      mimeType: document.mimeType,
      size: document.size,
      ocrText: document.ocrText,
      errorMessage: document.errorMessage,
      interactions: document.interactions,
      fileUrl: `${baseUrl}/documents/${document.id}/file`,
      downloadUrl: `${baseUrl}/documents/${document.id}/download`,
    };
  }
}
