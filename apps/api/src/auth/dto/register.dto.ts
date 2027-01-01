
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
  MaxLength,
} from 'class-validator';

export enum RegisterUserRole {
  CROP_FARMER = 'CROP_FARMER',
  VETERINARY_DOCTOR = 'VETERINARY_DOCTOR',
  AGRONOMIST = 'AGRONOMIST',
  COW_OWNER = 'COW_OWNER',
  POULTRY_OWNER = 'POULTRY_OWNER',
  BUYER_SELLER = 'BUYER_SELLER',
}

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  fullName: string;

  @IsString()
  @Matches(/^01[3-9]\d{8}$/, {
    message: 'Enter a valid Bangladeshi mobile number',
  })
  phone: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @IsNotEmpty()
  district: string;

  @IsEnum(RegisterUserRole)
  role: RegisterUserRole;
}
