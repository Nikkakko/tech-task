import { IsString, IsNotEmpty, IsEmail, MinLength } from 'class-validator';

export class SignUserDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  username: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}

