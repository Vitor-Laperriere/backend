import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Worker } from "bullmq";
import { ConfigService } from "@nestjs/config";
import { OcrService } from "../ocr/OcrService";
import { PrismaDocumentRepository } from "../prisma/PrismaDocumentRepository";
import { PrismaInteractionRepository } from "../prisma/PrismaInteractionRepository";

type OcrJob = {
  documentId: string;
  path: string;
};

@Injectable()
export class OcrWorker implements OnModuleInit, OnModuleDestroy {
  private worker?: Worker;

  constructor(
    private readonly config: ConfigService,
    private readonly ocrService: OcrService,
    private readonly documents: PrismaDocumentRepository,
    private readonly interactions: PrismaInteractionRepository,
  ) {}

  async onModuleInit() {
    const connection = { url: this.config.get<string>("REDIS_URL") };
    this.worker = new Worker<OcrJob>(
      "ocr",
      async (job) => {
        await this.documents.updateStatus(job.data.documentId, "PROCESSING", null);
        try {
          const text = await this.ocrService.extractText(job.data.path);
          await this.documents.saveOcrResult(job.data.documentId, text);
          await this.interactions.create({
            documentId: job.data.documentId,
            question: "OCR",
            answer: text,
          });
        } catch (error) {
          await this.documents.updateStatus(
            job.data.documentId,
            "FAILED",
            (error as Error).message ?? "OCR failed",
          );
          throw error;
        }
      },
      { connection },
    );

    this.worker.on("failed", async (job, err) => {
      if (job?.data?.documentId) {
        await this.documents.updateStatus(job.data.documentId, "FAILED", err?.message);
      }
    });
  }

  async onModuleDestroy() {
    await this.worker?.close();
  }
}
