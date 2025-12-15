import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";
import { HttpExceptionFilter } from "./shared/http/exception.filter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new HttpExceptionFilter());
  const config = app.get(ConfigService);
  const frontendUrl = config.get<string>("FRONTEND_URL");
  const corsOrigins = frontendUrl ? [frontendUrl] : ["http://localhost:3000"];
  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });
  const port = config.get<number>("PORT") ?? 3001;
  await app.listen(port);
}
bootstrap();
