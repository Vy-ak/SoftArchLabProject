import { Module } from '@nestjs/common';
import { RunsService } from './runs.service';
import { RunsController } from './runs.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtStrategy } from '../auth/jwt.strategy';

@Module({
  providers: [RunsService, PrismaService, JwtStrategy],
  controllers: [RunsController]
})
export class RunsModule {}
