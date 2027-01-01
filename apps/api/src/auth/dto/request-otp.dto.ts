import { IsString, Matches } from 'class-validator';

export class RequestOtpDto {
  @IsString()
  @Matches(/^01[3-9]\d{8}$/)
  phone: string;
}