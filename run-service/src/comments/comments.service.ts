import { Injectable, HttpException, HttpStatus, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/comments.dto';
import * as crypto from 'crypto';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async createComment(currentUserId: string, createCommentDto: CreateCommentDto) {
    if (createCommentDto.user_id !== currentUserId) {
      throw new ForbiddenException('User ID tidak sesuai dengan token otentikasi. Anda tidak bisa menggunakan ID orang lain.');
    }

    const runExists = await this.prisma.runs.findUnique({
      where: { run_id: createCommentDto.run_id },
    });

    if (!runExists) {
      throw new HttpException('Run ID tidak ditemukan', HttpStatus.BAD_REQUEST);
    }

    await this.prisma.comments.create({
      data: {
        comment_id: crypto.randomUUID(),
        run_id: createCommentDto.run_id,
        user_id: currentUserId,
        comment: createCommentDto.comment,
        created_at: new Date(),
      },
    });

    return { message: 'Comment berhasil dibuat' };
  }

  async deleteComment(commentId: string, currentUserId: string) {
    const comment = await this.prisma.comments.findUnique({
      where: { comment_id: commentId },
    });

    if (!comment) {
      throw new HttpException('Komentar tidak ditemukan', HttpStatus.NOT_FOUND);
    }

    if (comment.user_id !== currentUserId) {
      throw new ForbiddenException('Akses ditolak: Anda tidak memiliki izin untuk menghapus komentar milik orang lain');
    }

    await this.prisma.comments.delete({
      where: { comment_id: commentId },
    });

    return { message: 'Comment berhasil dihapus' };
  }
}