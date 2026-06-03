import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { GamesService } from './games.service';
import { CreateGameDto, UpdateGameDto } from './dto/game.dto';
import { JwtAuthGuard, AdminGuard } from '../auth/guards';

@ApiTags('Games')
@Controller() 
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get('games')
  getAllGames() {
    return this.gamesService.getAllGames();
  }

  @Get('games/:id')
  getGameById(@Param('id') id: string) {
    return this.gamesService.getGameById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('admin/games')
  createGame(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.createGame(createGameDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Patch('admin/games/:id/update')
  updateGame(@Param('id') id: string, @Body() updateGameDto: UpdateGameDto) {
    return this.gamesService.updateGame(id, updateGameDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Delete('admin/games/:id/delete')
  deleteGame(@Param('id') id: string) {
    return this.gamesService.deleteGame(id);
  }
}