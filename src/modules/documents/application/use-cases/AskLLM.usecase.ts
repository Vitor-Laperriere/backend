import { ConflictException, ForbiddenException, Injectable } from "@nestjs/common";
import { Interaction } from "../../domain/Interaction";
import { LlmService } from "../../infrastructure/llm/LlmService";
import { NotFoundError } from "../../../../shared/errors/NotFoundError";
import { PrismaDocumentRepository } from "../../infrastructure/prisma/PrismaDocumentRepository";
import { PrismaInteractionRepository } from "../../infrastructure/prisma/PrismaInteractionRepository";

@Injectable()
export class AskLLMUseCase {
  constructor(
    private readonly llm: LlmService,
    private readonly interactions: PrismaInteractionRepository,
    private readonly documents: PrismaDocumentRepository,
  ) {}

  async execute(documentId: string, userId: string, question: string): Promise<Interaction> {
    const document = await this.documents.findByIdForUser(documentId, userId);
    if (!document) throw new NotFoundError("Document not found");
    if (document.userId !== userId) throw new ForbiddenException();
    if (document.status !== "READY" || !document.ocrText) {
      throw new ConflictException("OCR ainda em processamento");
    }
    const answer = await this.llm.ask(document, question);
    return this.interactions.create({ documentId, question, answer });
  }
}
