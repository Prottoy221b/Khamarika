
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

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // USER REGISTRATION
  async register(registerDto: RegisterDto) {
    const { fullName, phone, email, password, district, role } =
      registerDto;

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
}
