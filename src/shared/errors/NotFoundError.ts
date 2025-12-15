import { DomainError } from "./DomainError";

export class NotFoundError extends DomainError {
  constructor(message = "Resource not found") {
    super(message, 404);
  }
}
