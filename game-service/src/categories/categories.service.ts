import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
import * as crypto from 'crypto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async getCategoryById(id: string) {
    const category = await this.prisma.run_categories.findUnique({
      where: { run_category_id: id },
      include: { games: true }, 
    });
    
    if (!category) throw new HttpException('Kategori tidak ditemukan', HttpStatus.NOT_FOUND);
  }

  async createCategory(createCategoryDto: CreateCategoryDto) {
    const gameExists = await this.prisma.games.findUnique({
      where: { game_id: createCategoryDto.game_id },
    });

    if (!gameExists) {
      throw new HttpException('Game ID tidak ditemukan', HttpStatus.BAD_REQUEST);
    }

    await this.prisma.run_categories.create({
      data: {
        run_category_id: crypto.randomUUID(),
        game_id: createCategoryDto.game_id,
        run_category_name: createCategoryDto.run_category_name,
      },
    });
    
    return { message: 'Run category record telah berhasil dibuat' };
  }

  async updateCategory(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.prisma.run_categories.findUnique({ where: { run_category_id: id } });
    if (!category) throw new HttpException('Kategori tidak ditemukan', HttpStatus.NOT_FOUND);

    await this.prisma.run_categories.update({
      where: { run_category_id: id },
      data: {
        run_category_name: updateCategoryDto.run_category_name,
      },
    });
    
    return { message: 'Run category record telah berhasil di update' };
  }

  async deleteCategory(id: string) {
    const category = await this.prisma.run_categories.findUnique({ where: { run_category_id: id } });
    if (!category) throw new HttpException('Kategori tidak ditemukan', HttpStatus.NOT_FOUND);

    await this.prisma.run_categories.delete({ where: { run_category_id: id } });
    
    return { message: 'Run category record telah berhasil dihapus' };
  }
}