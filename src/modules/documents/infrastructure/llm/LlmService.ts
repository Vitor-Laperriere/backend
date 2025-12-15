import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import OpenAI from "openai";
import { Document } from "../../domain/Document";
import { buildPrompt } from "./prompt.builder";

@Injectable()
export class LlmService {
  private client: OpenAI | null;
  private readonly apiKey?: string | null;

  constructor(private readonly config: ConfigService) {
    this.apiKey = this.config.get<string>("OPENAI_API_KEY");
    this.client = this.apiKey
      ? new OpenAI({
          apiKey: this.apiKey,
        })
      : null;
  }

  async ask(document: Document, question: string): Promise<string> {
    const prompt = buildPrompt(document, question);
    // For local dev we short-circuit if no api key is set.
    if (!this.apiKey || !this.client) {
      return `LLM (simulado): ${prompt}`;
    }

    const response = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Você é um assistente que usa o OCR de documentos." },
        { role: "user", content: prompt },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (Array.isArray(content)) {
      return content.map((part) => (typeof part === "string" ? part : (part as any).text ?? "")).join("\n");
    }
    return content ?? "Sem resposta";
  }
}
