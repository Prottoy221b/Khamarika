import { IsString, Matches } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @Matches(/^01[3-9]\d{8}$/)
  phone: string;

  @IsString()
  @Matches(/^\d{6}$/)
  otp: string;
}