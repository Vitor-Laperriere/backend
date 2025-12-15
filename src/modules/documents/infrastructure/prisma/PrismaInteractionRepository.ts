import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../providers/prisma/prisma.service";
import { InteractionRepository } from "../../domain/InteractionRepository";
import { Interaction } from "../../domain/Interaction";

@Injectable()
export class PrismaInteractionRepository implements InteractionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    documentId: string;
    question: string;
    answer: string;
  }): Promise<Interaction> {
    const interaction = await this.prisma.interaction.create({ data });
    return new Interaction(
      interaction.id,
      interaction.question,
      interaction.answer,
      interaction.documentId,
      interaction.createdAt,
    );
  }
}
