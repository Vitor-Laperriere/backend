import { DocumentStatus } from "../../domain/DocumentStatus";

export type UploadDocumentResultDto = {
  documentId: string;
  status: DocumentStatus;
};
