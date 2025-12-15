import { Injectable } from "@nestjs/common";
import { PrismaDocumentRepository } from "../../infrastructure/prisma/PrismaDocumentRepository";
import { Document } from "../../domain/Document";

@Injectable()
export class ListDocumentsUseCase {
  constructor(private readonly documents: PrismaDocumentRepository) {}

  async execute(userId: string): Promise<Document[]> {
    return this.documents.listByUser(userId);
  }
}
