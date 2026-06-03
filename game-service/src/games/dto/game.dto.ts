import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateGameDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Nama game tidak boleh kosong' })
  game_name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Deskripsi game tidak boleh kosong' })
  description: string;
}

export class UpdateGameDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  game_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;
}