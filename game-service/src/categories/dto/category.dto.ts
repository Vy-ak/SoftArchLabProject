import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Game ID tidak boleh kosong' })
  game_id: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Nama kategori tidak boleh kosong' })
  run_category_name: string;
}

export class UpdateCategoryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  run_category_name?: string;
}