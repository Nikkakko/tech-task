import { Injectable } from "@nestjs/common";
import * as jwt from "jsonwebtoken";
import { SignUserDto, DecodeTokenDto } from "@shared/common";

@Injectable()
export class JwtService {
  private readonly secret =
    process.env.JWT_SECRET || "super-secret-key-change-in-production";

  signUser(data: SignUserDto): { token: string } {
    const payload = {
      userId: data.userId,
      email: data.email,
      username: data.username,
    };

    const token = jwt.sign(payload, this.secret, {
      expiresIn: "1h",
    });

    return { token };
  }

  decodeToken(data: DecodeTokenDto): {
    valid: boolean;
    user?: any;
    error?: string;
  } {
    try {
      const decoded = jwt.verify(data.token, this.secret);
      return {
        valid: true,
        user: decoded,
      };
    } catch (error) {
      return {
        valid: false,
        error: (error as Error).message,
      };
    }
  }
}
