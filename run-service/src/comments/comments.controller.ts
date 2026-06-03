import { Controller, Post, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/comments.dto';
import { JwtAuthGuard } from '../auth/guards';

@ApiTags('Comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  createComment(@Request() req, @Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.createComment(req.user.userId, createCommentDto); 
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteComment(@Param('id') id: string, @Request() req) {
    return this.commentsService.deleteComment(id, req.user.userId);
  }
}