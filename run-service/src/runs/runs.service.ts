import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRunDto } from './dto/run.dto';
import * as crypto from 'crypto';

@Injectable()
export class RunsService {
  constructor(private prisma: PrismaService) {}

  private formatDuration(seconds: bigint | number): string {
    const total = Number(seconds);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${h} Hour(s) ${m} Minute(s) ${s} Second(s)`;
  }

  async createRun(userId: string, createRunDto: CreateRunDto) {
    try {
      const response = await fetch(`http://localhost:3001/categories/${createRunDto.run_category_id}`);
      if (!response.ok) throw new Error();
    } catch (error) {
      throw new HttpException('Run category id tidak valid', HttpStatus.BAD_REQUEST);
    }

    await this.prisma.runs.create({
      data: {
        run_id: crypto.randomUUID(),
        run_category_id: createRunDto.run_category_id,
        user_id: userId,
        vod_url: createRunDto.vod_url,
        run_duration: BigInt(createRunDto.run_duration), 
        submitted_at: new Date(),
        status: 'PENDING', 
      },
    });

    return { message: 'Run entry successfully created' };
  }
  
  async getRunsByCategory(categoryId: string) {
    const runsData = await this.prisma.runs.findMany({
      where: { run_category_id: categoryId, status: 'ACCEPTED' },
      orderBy: { run_duration: 'asc' },
    });
    
    return runsData.map(run => ({
      ...run,
      run_duration: this.formatDuration(run.run_duration)
    }));
  }

  async getRunsByUser(targetUserId: string, currentUserId: string) {
    const statusFilter = targetUserId === currentUserId ? undefined : 'ACCEPTED';

    const runsData = await this.prisma.runs.findMany({
      where: {
        user_id: targetUserId,
        ...(statusFilter && { status: statusFilter })
      },
    });

    return runsData.map(run => ({
      ...run,
      run_duration: this.formatDuration(run.run_duration) 
    }));
  }

  async getRunById(runId: string) {
    const run = await this.prisma.runs.findUnique({
      where: { run_id: runId },
      include: { comments: true }
    });
    if (!run) throw new HttpException('Run tidak ditemukan', HttpStatus.NOT_FOUND);

    return {
      ...run,
      run_duration: this.formatDuration(run.run_duration)
    };
  }

  async getRunsByStatus(status: string) {
    const upperStatus = status.toUpperCase();
    const runsData = await this.prisma.runs.findMany({
      where: { status: upperStatus }
    });
    return runsData.map(run => ({
      ...run,
      run_duration: this.formatDuration(run.run_duration)
    }));
  }

  async updateRunStatus(runId: string, newStatus: string) {
    const run = await this.prisma.runs.findUnique({ where: { run_id: runId } });
    if (!run) throw new HttpException('Run tidak ditemukan', HttpStatus.NOT_FOUND);

    await this.prisma.runs.update({
      where: { run_id: runId },
      data: { status: newStatus, verified_at: new Date() }
    });
    
    return { message: `Run entry ${newStatus.toLowerCase()}` };
  }
}