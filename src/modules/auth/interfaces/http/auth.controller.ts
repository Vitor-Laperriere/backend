import {
  Body,
  ConflictException,
  Controller,
  Post,
  UnauthorizedException,
} from "@nestjs/common";
import { hash, compare } from "bcryptjs";
import { IsEmail, IsString, MinLength } from "class-validator";
import { PrismaUserRepository } from "../../infrastructure/prisma/PrismaUserRepository";
import { TokenService } from "../../infrastructure/security/token.service";

class AuthDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;
}

@Controller("auth")
export class AuthController {
  constructor(
    private readonly users: PrismaUserRepository,
    private readonly tokenService: TokenService,
  ) {}

  @Post("register")
  async register(@Body() body: AuthDto) {
    const passwordHash = await hash(body.password, 10);
    const existing = await this.users.findByEmail(body.email);
    if (existing) {
      throw new ConflictException("Email already registered");
    }
    const user = await this.users.create(body.email, passwordHash);
    const token = this.tokenService.sign({ sub: user.id, email: user.email });
    return { token, user: { id: user.id, email: user.email } };
  }

  @Post("login")
  async login(@Body() body: AuthDto) {
    const user = await this.users.findByEmail(body.email);
    if (!user) throw new UnauthorizedException("Invalid credentials");
    const valid = await compare(body.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException("Invalid credentials");
    const token = this.tokenService.sign({ sub: user.id, email: user.email });
    return { token, user: { id: user.id, email: user.email } };
  }
}
