import { Document } from "./Document";
import { DocumentStatus } from "./DocumentStatus";

export interface DocumentRepository {
  create(data: {
    name: string;
    path: string;
    userId: string;
    mimeType: string;
    size: number;
    status: DocumentStatus;
  }): Promise<Document>;

  listByUser(userId: string): Promise<Document[]>;
  findById(id: string): Promise<Document | null>;
  findByIdWithInteractions(id: string): Promise<Document | null>;
  findByIdForUser(id: string, userId: string): Promise<Document | null>;
  updateStatus(id: string, status: DocumentStatus, errorMessage?: string | null): Promise<void>;
  saveOcrResult(id: string, text: string): Promise<void>;
}
