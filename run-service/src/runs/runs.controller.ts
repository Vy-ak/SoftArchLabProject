import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RunsService } from './runs.service';
import { CreateRunDto } from './dto/run.dto';
import { JwtAuthGuard, AdminGuard } from '../auth/guards';

@ApiTags('Runs')
@Controller() 
export class RunsController {
  constructor(private readonly runsService: RunsService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('runs')
  createRun(@Request() req, @Body() createRunDto: CreateRunDto) {
    return this.runsService.createRun(req.user.userId, createRunDto);
  }

  @Get('runs/:id/category')
  getRunsByCategory(@Param('id') id: string) {
    return this.runsService.getRunsByCategory(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('runs/:id/user')
  getRunsByUser(@Param('id') targetUserId: string, @Request() req) {
    return this.runsService.getRunsByUser(targetUserId, req.user.userId);
  }

  @Get('runs/:id')
  getRunById(@Param('id') id: string) {
    return this.runsService.getRunById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('admin/runs/:status')
  getRunsByStatus(@Param('status') status: string) {
    return this.runsService.getRunsByStatus(status);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('admin/runs/:id/accept')
  acceptRun(@Param('id') id: string) {
    return this.runsService.updateRunStatus(id, 'ACCEPTED'); 
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('admin/runs/:id/reject')
  rejectRun(@Param('id') id: string) {
    return this.runsService.updateRunStatus(id, 'REJECTED'); 
  }
}