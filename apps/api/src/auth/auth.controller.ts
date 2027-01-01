
import {
  Body,
  Controller,
  Get,
  Post,
  Patch,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { Roles, AppRole } from './decorators/roles.decorator.js';
import { RolesGuard } from './guards/roles.guard.js';

const ACCESS_BY_ROLE: Record<AppRole, string[]> = {
  CROP_FARMER: [
    'CROP_MANAGEMENT',
    'DISEASE_INFORMATION',
    'EXPERT_CONSULTATION',
  ],
  VETERINARY_DOCTOR: [
    'VETERINARY_SERVICES',
    'DISEASE_INFORMATION',
    'EXPERT_CONSULTATION',
  ],
  AGRONOMIST: [
    'CROP_ADVISORY',
    'DISEASE_INFORMATION',
    'EXPERT_CONSULTATION',
  ],
  COW_OWNER: [
    'CATTLE_MANAGEMENT',
    'DISEASE_INFORMATION',
    'EXPERT_CONSULTATION',
  ],
  POULTRY_OWNER: [
    'POULTRY_MANAGEMENT',
    'DISEASE_INFORMATION',
    'EXPERT_CONSULTATION',
  ],
  BUYER_SELLER: [
    'MARKETPLACE',
    'PRODUCT_MANAGEMENT',
    'ORDER_MANAGEMENT',
  ],
};

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // USER REGISTRATION
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // USER LOGIN
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  // GET USER PROFILE
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: { user: { userId: string } }) {
    return this.authService.getProfile(req.user.userId);
  }

  // UPDATE USER PROFILE
  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  updateProfile(
    @Req() req: { user: { userId: string } },
    @Body() updateDto: UpdateProfileDto,
  ) {
    return this.authService.updateProfile(req.user.userId, updateDto);
  }

  // CHANGE USER PASSWORD
  @Patch('change-password')
  @UseGuards(JwtAuthGuard)
  changePassword(
    @Req() req: { user: { userId: string } },
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    return this.authService.changePassword(
      req.user.userId,
      changePasswordDto,
    );
  }

  // VETERINARY DOCTOR ONLY TEST API
  @Get('doctor-test')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('VETERINARY_DOCTOR')
  doctorTest() {
    return {
      success: true,
      message: 'Welcome Veterinary Doctor!',
    };
  }

  // GET LOGGED-IN USER ACCESS
  @Get('my-access')
  @UseGuards(JwtAuthGuard)
  getMyAccess(@Req() req: { user: { role: AppRole } }) {
    return {
      success: true,
      role: req.user.role,
      access: ACCESS_BY_ROLE[req.user.role] ?? [],
    };
  }
}
