import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { promises as fs } from "fs";
import { join, resolve } from "path";
import { StoredFile } from "./storage.types";
import { generateId } from "../../../../shared/utils/id";

@Injectable()
export class LocalFileStorage {
  constructor(private readonly config: ConfigService) {}

  async save(file: Express.Multer.File): Promise<string> {
    const uploadDir = this.config.get<string>("UPLOAD_DIR") ?? "uploads";
    const absoluteDir = resolve(process.cwd(), uploadDir);
    await fs.mkdir(absoluteDir, { recursive: true });
    const fileName = `${generateId()}-${file.originalname}`;
    const filePath = join(absoluteDir, fileName);
    await fs.writeFile(filePath, file.buffer);
    return filePath;
  }

  async get(path: string): Promise<StoredFile> {
    const buffer = await fs.readFile(path);
    return { path, originalName: path.split("/").pop() ?? "file", buffer };
  }
}
