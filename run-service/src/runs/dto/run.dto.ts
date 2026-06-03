import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRunDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Run category ID harus diisi' })
  run_category_id: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'VOD URL harus diisi' })
  vod_url: string;

  @ApiProperty({ description: 'Durasi run dalam hitungan detik' })
  @IsNumber({}, { message: 'Durasi run harus berupa angka' })
  @IsNotEmpty({ message: 'Durasi run harus diisi' })
  run_duration: number;
}