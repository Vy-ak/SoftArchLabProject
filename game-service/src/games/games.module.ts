import { Module } from '@nestjs/common';
import { GamesController } from './games.controller';
import { GamesService } from './games.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtStrategy } from '../auth/jwt.strategy';

@Module({
  providers: [GamesService, PrismaService, JwtStrategy],
  controllers: [GamesController],
  
})
export class GamesModule {}