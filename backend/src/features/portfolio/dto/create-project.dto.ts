import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  trimOptionalString,
  trimString,
  trimStringArray,
} from './dto-transformers';

export class CreateProjectDto {
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  title: string;

  @Transform(trimOptionalString)
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @Transform(trimStringArray)
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  @MinLength(1, { each: true })
  @MaxLength(50, { each: true })
  techStack?: string[];

  @Transform(trimOptionalString)
  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  @MaxLength(2048)
  github?: string;

  @Transform(trimOptionalString)
  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  @MaxLength(2048)
  demo?: string;
}
