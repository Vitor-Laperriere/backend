import { ConflictException, Injectable } from "@nestjs/common";
import { PdfComposer } from "../../infrastructure/pdf/PdfComposer";
import { NotFoundError } from "../../../../shared/errors/NotFoundError";
import { PrismaDocumentRepository } from "../../infrastructure/prisma/PrismaDocumentRepository";

@Injectable()
export class DownloadDocumentPdfUseCase {
  constructor(
    private readonly documents: PrismaDocumentRepository,
    private readonly pdfComposer: PdfComposer,
  ) {}

  async execute(documentId: string, userId: string): Promise<Buffer> {
    const document = await this.documents.findByIdForUser(documentId, userId);
    if (!document) throw new NotFoundError("Document not found");
    if (document.status !== "READY" || !document.ocrText) {
      throw new ConflictException("OCR ainda em processamento");
    }
    return this.pdfComposer.compose(document);
  }
}
