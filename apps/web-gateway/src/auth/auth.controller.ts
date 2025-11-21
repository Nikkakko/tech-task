import { Controller, Post, Body, Inject } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { SignUserDto, DecodeTokenDto, RMQ_PATTERNS } from "@shared/common";
import { firstValueFrom } from "rxjs";

@Controller("auth")
export class AuthController {
  constructor(@Inject("JWT_SERVICE") private readonly jwtClient: ClientProxy) {}

  @Post("sign-user")
  async signUser(@Body() signUserDto: SignUserDto) {
    try {
      const result = await firstValueFrom(
        this.jwtClient.send(RMQ_PATTERNS.JWT_SIGN, signUserDto)
      );
      return result;
    } catch (error) {
      return {
        error: "Failed to sign user",
        details: (error as Error).message,
      };
    }
  }

  @Post("decode-token")
  async decodeToken(@Body() decodeTokenDto: DecodeTokenDto) {
    try {
      const result = await firstValueFrom(
        this.jwtClient.send(RMQ_PATTERNS.JWT_DECODE, decodeTokenDto)
      );
      return result;
    } catch (error) {
      return {
        valid: false,
        error: "Failed to decode token",
        details: (error as Error).message,
      };
    }
  }
}
