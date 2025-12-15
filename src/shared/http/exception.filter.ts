import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from "@nestjs/common";
import { Request, Response } from "express";
import { mapError } from "./response.mapper";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const message = exception.message || "Http error";
      response.status(status).json({
        statusCode: status,
        message,
        path: request.url,
      });
      return;
    }

    const mapped = mapError(exception);
    response.status(mapped.statusCode).json({
      ...mapped,
      path: request.url,
    });
  }
}
