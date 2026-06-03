import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RunsModule } from './runs/runs.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [RunsModule, CommentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
