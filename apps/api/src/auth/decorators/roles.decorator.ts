
import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

export type AppRole =
  | 'CROP_FARMER'
  | 'VETERINARY_DOCTOR'
  | 'AGRONOMIST'
  | 'COW_OWNER'
  | 'POULTRY_OWNER'
  | 'BUYER_SELLER';

export const Roles = (...roles: AppRole[]) =>
  SetMetadata(ROLES_KEY, roles);
