import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../providers/prisma/prisma.service";
import { DocumentRepository } from "../../domain/DocumentRepository";
import { Document } from "../../domain/Document";
import { DocumentStatus } from "../../domain/DocumentStatus";
import { Interaction } from "../../domain/Interaction";

@Injectable()
export class PrismaDocumentRepository implements DocumentRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toDomain(doc: any): Document {
    const interactions =
      doc.interactions?.map(
        (i: any) => new Interaction(i.id, i.question, i.answer, i.documentId, i.createdAt),
      ) ?? [];
    return new Document(
      doc.id,
      doc.name,
      doc.path,
      doc.mimeType,
      doc.size,
      doc.status,
      doc.userId,
      interactions,
      doc.ocrText ?? null,
      doc.errorMessage ?? null,
      doc.createdAt,
      doc.updatedAt,
    );
  }

  async create(data: {
    name: string;
    path: string;
    userId: string;
    mimeType: string;
    size: number;
    status: DocumentStatus;
  }): Promise<Document> {
    const created = await this.prisma.document.create({ data });
    return this.toDomain(created);
  }

  async listByUser(userId: string): Promise<Document[]> {
    const docs = await this.prisma.document.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
    return docs.map((doc) => this.toDomain(doc));
  }

  async findById(id: string): Promise<Document | null> {
    const doc = await this.prisma.document.findUnique({ where: { id } });
    return doc ? this.toDomain(doc) : null;
  }

  async findByIdWithInteractions(id: string): Promise<Document | null> {
    const doc = await this.prisma.document.findUnique({
      where: { id },
      include: { interactions: { orderBy: { createdAt: "desc" } } },
    });
    return doc ? this.toDomain(doc) : null;
  }

  async findByIdForUser(id: string, userId: string): Promise<Document | null> {
    const doc = await this.prisma.document.findFirst({
      where: { id, userId },
      include: { interactions: { orderBy: { createdAt: "desc" } } },
    });
    return doc ? this.toDomain(doc) : null;
  }

  async updateStatus(id: string, status: DocumentStatus, errorMessage?: string | null): Promise<void> {
    await this.prisma.document.update({ where: { id }, data: { status, errorMessage } });
  }

  async saveOcrResult(id: string, text: string): Promise<void> {
    await this.prisma.document.update({
      where: { id },
      data: { ocrText: text, status: "READY", errorMessage: null },
    });
  }
}
