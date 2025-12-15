import { Interaction } from "./Interaction";

export interface InteractionRepository {
  create(data: {
    documentId: string;
    question: string;
    answer: string;
  }): Promise<Interaction>;
}
