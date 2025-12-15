import { Injectable } from "@nestjs/common";
import { promises as fs } from "fs";
import Tesseract from "tesseract.js";
import { logger } from "../../../../shared/logging/logger";
import { OcrResult } from "./ocr.types";

@Injectable()
export class OcrService {
  async extractText(path: string): Promise<string> {
    await fs.access(path);
    try {
      const { data } = await Tesseract.recognize(path, "por+eng");
      const text = data?.text?.trim() ?? "";
      const result: OcrResult = { text };
      return result.text;
    } catch (error) {
      logger.error(`Erro ao executar OCR para ${path}: ${(error as Error).message}`);
      throw error;
    }
  }
}
