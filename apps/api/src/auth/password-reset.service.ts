import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { randomInt, randomBytes, createHmac } from 'crypto';
import { hash } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RequestOtpDto } from './dto/request-otp.dto.js';
import { VerifyOtpDto } from './dto/verify-otp.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';

@Injectable()
export class PasswordResetService {
  constructor(private readonly prisma: PrismaService) {}

  private getSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is missing');
    }
    return secret;
  }

  private hashValue(value: string): string {
    return createHmac('sha256', this.getSecret())
      .update(value)
      .digest('hex');
  }

  async requestOtp(dto: RequestOtpDto) {
    const user = await this.prisma.user.findUnique({
      where: { phone: dto.phone },
    });

    // পুরোনো OTP বাতিল
    await this.prisma.passwordResetOtp.deleteMany({
      where: { phone: dto.phone },
    });

    // Account না থাকলেও একই response
    if (!user || !user.isActive) {
      return {
        success: true,
        message: 'If the account exists, an OTP has been generated.',
      };
    }

    const otp = randomInt(100000, 1000000).toString();

    await this.prisma.passwordResetOtp.create({
      data: {
        phone: dto.phone,
        otpHash: this.hashValue(otp),
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
    });

    // শুধুমাত্র Development Mode-এ OTP দেখাবে
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[KHAMARIKA DEV OTP] ${dto.phone}: ${otp}`);
    }

    return {
      success: true,
      message: 'If the account exists, an OTP has been generated.',
    };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const record = await this.prisma.passwordResetOtp.findFirst({
      where: { phone: dto.phone },
      orderBy: { createdAt: 'desc' },
    });

    if (
      !record ||
      record.expiresAt < new Date() ||
      record.verifiedAt ||
      record.attempts >= 5
    ) {
      throw new BadRequestException('OTP is invalid or expired');
    }

    const suppliedHash = this.hashValue(dto.otp);

    if (suppliedHash !== record.otpHash) {
      await this.prisma.passwordResetOtp.update({
        where: { id: record.id },
        data: { attempts: { increment: 1 } },
      });

      throw new BadRequestException('Incorrect OTP');
    }

    const resetToken = randomBytes(32).toString('hex');

    await this.prisma.passwordResetOtp.update({
      where: { id: record.id },
      data: {
        verifiedAt: new Date(),
        resetTokenHash: this.hashValue(resetToken),
        resetTokenExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    return {
      success: true,
      message: 'OTP verified successfully',
      resetToken,
      expiresIn: '10 minutes',
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const tokenHash = this.hashValue(dto.resetToken);

    const record = await this.prisma.passwordResetOtp.findFirst({
      where: {
        phone: dto.phone,
        resetTokenHash: tokenHash,
        verifiedAt: { not: null },
        resetTokenExpiresAt: { gt: new Date() },
      },
    });

    if (!record) {
      throw new UnauthorizedException(
        'Invalid or expired reset token',
      );
    }

    const passwordHash = await hash(dto.newPassword, 12);

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { phone: dto.phone },
        data: { passwordHash },
      }),
      this.prisma.passwordResetOtp.deleteMany({
        where: { phone: dto.phone },
      }),
    ]);

    return {
      success: true,
      message: 'Password reset successfully!',
    };
  }
}