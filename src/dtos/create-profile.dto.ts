import { IsString, IsOptional, IsDateString, IsInt } from 'class-validator';

export class CreateProfileDto {
  @IsInt()
  userId: number;

  @IsString()
  fullName: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @IsOptional()
  @IsString()
  avatarUrl?: string;
}