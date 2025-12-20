// src/modules/auth/dto/register.dto.ts
import { IsString } from 'class-validator';

export class RegisterDto {
  @IsString()
  username: string;

  @IsString()
  password: string;

  @IsString()
  role: string;
}
