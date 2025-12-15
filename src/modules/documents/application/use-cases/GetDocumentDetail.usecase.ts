import { Injectable } from "@nestjs/common";
import { NotFoundError } from "../../../../shared/errors/NotFoundError";
import { Document } from "../../domain/Document";
import { PrismaDocumentRepository } from "../../infrastructure/prisma/PrismaDocumentRepository";

@Injectable()
export class GetDocumentDetailUseCase {
  constructor(private readonly documents: PrismaDocumentRepository) {}

  async execute(id: string, userId: string): Promise<Document> {
    const document = await this.documents.findByIdForUser(id, userId);
    if (!document) {
      throw new NotFoundError("Document not found");
    }
    return document;
  }
}
