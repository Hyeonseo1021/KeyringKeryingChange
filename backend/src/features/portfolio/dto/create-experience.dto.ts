import { Transform, Type } from 'class-transformer';
import {
  IsDate,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { trimOptionalString, trimString } from './dto-transformers';

export class CreateExperienceDto {
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  organization: string;

  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  position: string;

  @Transform(trimOptionalString)
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @Type(() => Date)
  @IsDate()
  startDate: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;
}
