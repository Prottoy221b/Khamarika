import {
  IsString,
  Matches,
  MinLength,
  MaxLength,
} from 'class-validator';

export class ResetPasswordDto {
  @IsString()
  @Matches(/^01[3-9]\d{8}$/)
  phone: string;

  @IsString()
  @MinLength(32)
  @MaxLength(200)
  resetToken: string;

  @IsString()
  @MinLength(8)
  @MaxLength(100)
  newPassword: string;
}