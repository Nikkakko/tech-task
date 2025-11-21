import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { JwtService } from './jwt.service';
import { SignUserDto, DecodeTokenDto, RMQ_PATTERNS } from '@shared/common';

@Controller()
export class JwtController {
  constructor(private readonly jwtService: JwtService) {}

  @MessagePattern(RMQ_PATTERNS.JWT_SIGN)
  signUser(data: SignUserDto) {
    return this.jwtService.signUser(data);
  }

  @MessagePattern(RMQ_PATTERNS.JWT_DECODE)
  decodeToken(data: DecodeTokenDto) {
    return this.jwtService.decodeToken(data);
  }
}

