import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtStrategy } from '../auth/jwt.strategy';

@Module({
  controllers: [CategoriesController],
  providers: [CategoriesService, PrismaService, JwtStrategy],
})
export class CategoriesModule {}
