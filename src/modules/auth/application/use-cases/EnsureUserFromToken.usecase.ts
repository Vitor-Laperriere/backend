import { Injectable } from "@nestjs/common";
import { NotFoundError } from "../../../../shared/errors/NotFoundError";
import { TokenService } from "../../infrastructure/security/token.service";
import { User } from "../../domain/User";
import { PrismaUserRepository } from "../../infrastructure/prisma/PrismaUserRepository";

@Injectable()
export class EnsureUserFromTokenUseCase {
  constructor(
    private readonly tokenService: TokenService,
    private readonly users: PrismaUserRepository,
  ) {}

  async execute(token: string): Promise<User> {
    const payload = this.tokenService.verify(token);
    const userId = payload.sub as string;
    const user = await this.users.findById(userId);
    if (!user) {
      throw new NotFoundError("User not found");
    }
    return user;
  }
}
