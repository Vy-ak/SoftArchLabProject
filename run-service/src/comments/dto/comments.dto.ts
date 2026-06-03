import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Run ID harus diisi' })
  run_id: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'User ID harus diisi' })
  user_id: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Komentar tidak boleh kosong' })
  comment: string;
}