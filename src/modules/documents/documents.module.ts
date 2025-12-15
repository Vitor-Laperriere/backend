import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "../auth/auth.module";
import { DocumentsController } from "./interfaces/http/documents.controller";
import { PrismaService } from "../../providers/prisma/prisma.service";
import { PrismaDocumentRepository } from "./infrastructure/prisma/PrismaDocumentRepository";
import { PrismaInteractionRepository } from "./infrastructure/prisma/PrismaInteractionRepository";
import { LocalFileStorage } from "./infrastructure/storage/LocalFileStorage";
import { OcrService } from "./infrastructure/ocr/OcrService";
import { QueueModule } from "./infrastructure/queue/queue.module";
import { UploadDocumentUseCase } from "./application/use-cases/UploadDocument.usecase";
import { ListDocumentsUseCase } from "./application/use-cases/ListDocuments.usecase";
import { GetDocumentDetailUseCase } from "./application/use-cases/GetDocumentDetail.usecase";
import { AskLLMUseCase } from "./application/use-cases/AskLLM.usecase";
import { LlmService } from "./infrastructure/llm/LlmService";
import { PdfComposer } from "./infrastructure/pdf/PdfComposer";
import { DownloadDocumentPdfUseCase } from "./application/use-cases/DownloadDocumentPdf.usecase";

@Module({
  imports: [ConfigModule, AuthModule, QueueModule],
  controllers: [DocumentsController],
  providers: [
    PrismaService,
    PrismaDocumentRepository,
    PrismaInteractionRepository,
    LocalFileStorage,
    OcrService,
    UploadDocumentUseCase,
    ListDocumentsUseCase,
    GetDocumentDetailUseCase,
    AskLLMUseCase,
    LlmService,
    PdfComposer,
    DownloadDocumentPdfUseCase,
  ],
})
export class DocumentsModule {}
