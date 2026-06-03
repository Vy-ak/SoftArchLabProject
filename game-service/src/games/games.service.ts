import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGameDto, UpdateGameDto } from './dto/game.dto';
import * as crypto from 'crypto';

@Injectable()
export class GamesService {
  constructor(private prisma: PrismaService) {}

  async getAllGames() {
    // Mengembalikan list semua game [cite: 121]
    return this.prisma.games.findMany(); 
  }

  async getGameById(id: string) {
    const game = await this.prisma.games.findUnique({
      where: { game_id: id },
      include: { run_categories: true },
    });
    
    if (!game) throw new HttpException('Game tidak ditemukan', HttpStatus.NOT_FOUND);
    return game;
  }

  async createGame(createGameDto: CreateGameDto) {
    await this.prisma.games.create({
      data: {
        game_id: crypto.randomUUID(),
        game_name: createGameDto.game_name,
        description: createGameDto.description,
      },
    });
    return { message: 'Game record dibuat dengan sukses' };
  }

  async updateGame(id: string, updateGameDto: UpdateGameDto) {
    const game = await this.prisma.games.findUnique({ where: { game_id: id } });
    if (!game) throw new HttpException('Game tidak ditemukan', HttpStatus.NOT_FOUND);

    await this.prisma.games.update({
      where: { game_id: id },
      data: {
        game_name: updateGameDto.game_name,
        description: updateGameDto.description,
      },
    });
    return { message: 'Game record sukses update' };
  }

  async deleteGame(id: string) {
    const game = await this.prisma.games.findUnique({ where: { game_id: id } });
    if (!game) throw new HttpException('Game tidak ditemukan', HttpStatus.NOT_FOUND);

    await this.prisma.games.delete({ where: { game_id: id } });
    return { message: 'Game record sukses dihapus' };
  }
}