import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../providers/prisma/prisma.service";
import { UserRepository } from "../../domain/UserRepository";
import { User } from "../../domain/User";

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user
      ? new User(user.id, user.email, user.password)
      : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user
      ? new User(user.id, user.email, user.password)
      : null;
  }

  async create(email: string, passwordHash: string): Promise<User> {
    const user = await this.prisma.user.create({
      data: { email, password: passwordHash },
    });
    return new User(user.id, user.email, user.password);
  }
}
