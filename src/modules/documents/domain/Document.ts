import { DocumentStatus } from "./DocumentStatus";
import { Interaction } from "./Interaction";

export class Document {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly path: string,
    public readonly mimeType: string,
    public readonly size: number,
    public status: DocumentStatus,
    public readonly userId: string,
    public readonly interactions: Interaction[] = [],
    public readonly ocrText: string | null = null,
    public readonly errorMessage: string | null = null,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}
}
