import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { Queue } from "bullmq";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class OcrQueue implements OnModuleDestroy {
  private queue: Queue;

  constructor(private readonly config: ConfigService) {
    const connection = { url: this.config.get<string>("REDIS_URL") };
    this.queue = new Queue("ocr", { connection });
  }

  async enqueue(documentId: string, path: string) {
    await this.queue.add(
      "ocr",
      { documentId, path },
      {
        attempts: 3,
        backoff: { type: "fixed", delay: 3000 },
        removeOnComplete: true,
        removeOnFail: true,
      },
    );
  }

  async onModuleDestroy() {
    await this.queue.close();
  }
}
