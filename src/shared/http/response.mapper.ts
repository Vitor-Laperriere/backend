import { DomainError } from "../errors/DomainError";

export function mapError(error: unknown) {
  if (error instanceof DomainError) {
    return {
      statusCode: error.status,
      message: error.message,
      error: error.constructor.name,
    };
  }

  return {
    statusCode: 500,
    message: "Internal server error",
    error: "InternalError",
  };
}
