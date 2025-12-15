import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class TokenService {
  constructor(
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
  ) {}

  private get secret() {
    return this.config.get<string>("JWT_SECRET") ?? "secret";
  }

  sign(payload: Record<string, unknown>): string {
    return this.jwt.sign(payload, {
      secret: this.secret,
      expiresIn: "7d",
    });
  }

  verify(token: string) {
    return this.jwt.verify(token, { secret: this.secret });
  }
}
