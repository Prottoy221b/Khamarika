
import {
  ConflictException,
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';

import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // USER REGISTRATION
  async register(registerDto: RegisterDto) {
    const { fullName, phone, email, password, district, role } = registerDto;

    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [{ phone }, ...(email ? [{ email }] : [])],
      },
    });

    if (existingUser) {
      throw new ConflictException(
        'An account with this phone number or email already exists',
      );
    }

    const passwordHash = await hash(password, 12);

    const user = await this.prisma.user.create({
      data: {
        fullName,
        phone,
        email,
        passwordHash,
        district,
        role,
      },
      select: {
        id: true,
        fullName: true,
        phone: true,
        email: true,
        district: true,
        role: true,
        isVerified: true,
        createdAt: true,
      },
    });

    return {
      success: true,
      message: 'KHAMARIKA account created successfully!',
      user,
    };
  }

  // USER LOGIN
  async login(loginDto: LoginDto) {
    const { phone, password } = loginDto;

    const user = await this.prisma.user.findUnique({
      where: { phone },
    });

    if (!user || !(await compare(password, user.passwordHash))) {
      throw new UnauthorizedException(
        'Invalid phone number or password',
      );
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Your account is inactive');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      phone: user.phone,
      role: user.role,
    });

    return {
      success: true,
      message: 'Login successful!',
      accessToken,
      tokenType: 'Bearer',
      expiresIn: '1d',
      user: {
        id: user.id,
        fullName: user.fullName,
        phone: user.phone,
        email: user.email,
        district: user.district,
        role: user.role,
        isVerified: user.isVerified,
      },
    };
  }

  // GET LOGGED-IN USER PROFILE
  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        fullName: true,
        phone: true,
        email: true,
        district: true,
        role: true,
        isVerified: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      success: true,
      user,
    };
  }

  // UPDATE LOGGED-IN USER PROFILE
  async updateProfile(userId: string, updateDto: UpdateProfileDto) {
    const { fullName, email, district } = updateDto;

    if (
      fullName === undefined &&
      email === undefined &&
      district === undefined
    ) {
      throw new ConflictException('Provide at least one field to update');
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    if (email && email !== existingUser.email) {
      const emailExists = await this.prisma.user.findUnique({
        where: { email },
      });

      if (emailExists) {
        throw new ConflictException('This email is already in use');
      }
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(fullName !== undefined ? { fullName } : {}),
        ...(email !== undefined ? { email } : {}),
        ...(district !== undefined ? { district } : {}),
      },
      select: {
        id: true,
        fullName: true,
        phone: true,
        email: true,
        district: true,
        role: true,
        isVerified: true,
        isActive: true,
        updatedAt: true,
      },
    });

    return {
      success: true,
      message: 'Profile updated successfully!',
      user: updatedUser,
    };
  }

  // CHANGE USER PASSWORD
  async changePassword(
    userId: string,
    changePasswordDto: ChangePasswordDto,
  ) {
    const { currentPassword, newPassword } = changePasswordDto;

    if (currentPassword === newPassword) {
      throw new ConflictException(
        'New password must be different from current password',
      );
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await compare(
      currentPassword,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const newPasswordHash = await hash(newPassword, 12);

    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });

    return {
      success: true,
      message: 'Password changed successfully!',
    };
  }
}
