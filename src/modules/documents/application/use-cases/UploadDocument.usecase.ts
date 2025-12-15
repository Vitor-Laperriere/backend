import { BadRequestException, Injectable } from "@nestjs/common";
import { UploadDocumentResultDto } from "../dto/UploadDocumentResult.dto";
import { LocalFileStorage } from "../../infrastructure/storage/LocalFileStorage";
import { OcrQueue } from "../../infrastructure/queue/ocr.queue";
import { PrismaDocumentRepository } from "../../infrastructure/prisma/PrismaDocumentRepository";

type UploadParams = {
  file: Express.Multer.File;
  userId: string;
};

@Injectable()
export class UploadDocumentUseCase {
  constructor(
    private readonly documents: PrismaDocumentRepository,
    private readonly storage: LocalFileStorage,
    private readonly queue: OcrQueue,
  ) {}

  async execute(params: UploadParams): Promise<UploadDocumentResultDto> {
    if (!params.file) {
      throw new BadRequestException("Arquivo obrigatório");
    }

    const savedPath = await this.storage.save(params.file);
    const document = await this.documents.create({
      name: params.file.originalname,
      path: savedPath,
      userId: params.userId,
      mimeType: params.file.mimetype,
      size: params.file.size,
      status: "PENDING",
    });
    await this.queue.enqueue(document.id, savedPath);
    return { documentId: document.id, status: document.status };
  }
}
