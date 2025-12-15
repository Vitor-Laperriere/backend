import { Injectable } from "@nestjs/common";
import PDFDocument from "pdfkit";
import { Document } from "../../domain/Document";

@Injectable()
export class PdfComposer {
  async compose(document: Document): Promise<Buffer> {
    const doc = new PDFDocument();
    const buffers: Buffer[] = [];
    doc.on("data", (chunk) => buffers.push(chunk as Buffer));
    doc.on("end", () => {});

    doc.fontSize(18).text(document.name, { underline: true });
    doc.moveDown();
    doc.fontSize(12).text(`Status: ${document.status}`);
    doc.moveDown();

    doc.fontSize(14).text("Arquivo original", { underline: true });
    doc.moveDown(0.5);
    if (document.mimeType.startsWith("image/")) {
      try {
        doc.image(document.path, { fit: [500, 500], align: "center" });
      } catch {
        doc.text("Não foi possível embutir a imagem, mas o arquivo está armazenado.");
      }
    } else {
      doc.text(`Arquivo salvo em ${document.path} (${document.mimeType}).`);
    }
    doc.moveDown();

    doc.fontSize(14).text("Texto OCR", { underline: true });
    doc.moveDown(0.5);
    doc.fontSize(12).text(document.ocrText ?? "OCR ainda não disponível");
    doc.moveDown();

    doc.fontSize(14).text("Interações", { underline: true });
    doc.moveDown(0.5);
    document.interactions.forEach((interaction) => {
      doc.font("Helvetica-Bold").text(`Q: ${interaction.question}`);
      doc.font("Helvetica").text(`A: ${interaction.answer}`);
      doc.moveDown();
    });

    doc.end();

    return await new Promise<Buffer>((resolve) => {
      doc.on("end", () => resolve(Buffer.concat(buffers)));
    });
  }
}
