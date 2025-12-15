import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { OcrQueue } from "./ocr.queue";
import { OcrWorker } from "./ocr.worker";
import { OcrService } from "../ocr/OcrService";
import { PrismaDocumentRepository } from "../prisma/PrismaDocumentRepository";
import { PrismaInteractionRepository } from "../prisma/PrismaInteractionRepository";
import { PrismaService } from "../../../../providers/prisma/prisma.service";

@Module({
  imports: [ConfigModule],
  providers: [
    OcrQueue,
    OcrWorker,
    OcrService,
    PrismaDocumentRepository,
    PrismaInteractionRepository,
    PrismaService,
  ],
  exports: [OcrQueue],
})
export class QueueModule {}
