import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateBookDto {
  @ApiProperty({ example: 'El principito' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Antoine de Saint-Exupéry' })
  @IsString()
  @IsNotEmpty()
  author!: string;

  @ApiProperty({ example: 'Ficción' })
  @IsString()
  @IsNotEmpty()
  genre!: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  @Min(1)
  pages!: number;

  @ApiProperty({ example: 5 })
  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number;

  @ApiProperty({ example: 'read', required: false })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ example: '2025-01-10', required: false })
  @IsOptional()
  @IsDateString()
  startedAt?: string;

  @ApiProperty({ example: '2025-01-20', required: false })
  @IsOptional()
  @IsDateString()
  finishedAt?: string;
}