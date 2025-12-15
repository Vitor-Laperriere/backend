import { Document } from "../../domain/Document";

export function buildPrompt(document: Document, question: string) {
  return `
Você é um assistente que responde perguntas com base no texto OCR de um documento.
Nome do documento: ${document.name}
Texto OCR:
${document.ocrText ?? "Sem texto disponível"}

Pergunta do usuário: ${question}
Responda de forma sucinta e em português.`;
}
