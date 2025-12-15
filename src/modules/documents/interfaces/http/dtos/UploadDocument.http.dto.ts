import type { Express } from "express";

export type UploadDocumentHttpDto = {
  file: Express.Multer.File;
};
