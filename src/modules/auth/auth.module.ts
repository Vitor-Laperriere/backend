import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { PrismaService } from "../../providers/prisma/prisma.service";
import { AuthController } from "./interfaces/http/auth.controller";
import { PrismaUserRepository } from "./infrastructure/prisma/PrismaUserRepository";
import { TokenService } from "./infrastructure/security/token.service";
import { JwtStrategy } from "./infrastructure/security/jwt.strategy";
import { JwtAuthGuard } from "./infrastructure/security/auth.guard";
import { EnsureUserFromTokenUseCase } from "./application/use-cases/EnsureUserFromToken.usecase";

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>("JWT_SECRET") ?? "secret",
        signOptions: { expiresIn: "7d" },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    PrismaService,
    PrismaUserRepository,
    TokenService,
    JwtStrategy,
    JwtAuthGuard,
    EnsureUserFromTokenUseCase,
  ],
  exports: [JwtAuthGuard, TokenService, PrismaUserRepository, EnsureUserFromTokenUseCase],
})
export class AuthModule {}
