import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request, HttpException, HttpStatus } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { WorkspaceGuard } from '../../common/guards/workspace.guard';

@Controller('sessions')
@UseGuards(JwtAuthGuard, WorkspaceGuard)
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  @Get()
  async findAll(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('type') type?: string,
  ) {
    return this.sessionsService.findAll(
      req.workspaceId ?? req.user.workspaceId,
      parseInt(page.toString()),
      parseInt(limit.toString()),
      type,
    );
  }

  @Get('archived')
  async getArchived(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.sessionsService.getArchived(
      req.user.workspaceId,
      parseInt(page.toString()),
      parseInt(limit.toString()),
    );
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.sessionsService.findOne(id, req.workspaceId ?? req.user.workspaceId);
  }

  @Post()
  async create(@Request() req, @Body() sessionData: any) {
    // Get user ID from JWT token - it should be in the 'sub' field
    const userId = req.user?.sub || req.user?.id;
    
    if (!userId) {
      throw new HttpException('User ID not found in authentication token', HttpStatus.UNAUTHORIZED);
    }
    
    return this.sessionsService.create(sessionData, userId, req.user.workspaceId);
  }

  @Put(':id')
  async update(@Request() req, @Param('id') id: string, @Body() sessionData: any) {
    return this.sessionsService.update(id, sessionData, req.user.workspaceId);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.sessionsService.remove(id, req.user.workspaceId);
  }

  @Post(':id/archive')
  async archive(@Request() req, @Param('id') id: string) {
    return this.sessionsService.archive(id, req.user.workspaceId);
  }

  @Post(':id/start')
  async start(@Request() req, @Param('id') id: string) {
    return this.sessionsService.start(id, req.workspaceId ?? req.user.workspaceId);
  }

  @Post(':id/end')
  async end(@Request() req, @Param('id') id: string) {
    return this.sessionsService.end(id, req.workspaceId ?? req.user.workspaceId);
  }

  @Get(':id/monitoring')
  async getMonitoring(@Request() req, @Param('id') id: string) {
    return this.sessionsService.getMonitoring(id, req.workspaceId ?? req.user.workspaceId);
  }

  @Get(':id/results')
  async getResults(@Request() req, @Param('id') id: string) {
    return this.sessionsService.getResults(id, req.workspaceId ?? req.user.workspaceId);
  }

  @Get(':id/participants')
  async getParticipants(@Request() req, @Param('id') id: string) {
    return this.sessionsService.getParticipants(id, req.workspaceId ?? req.user.workspaceId);
  }
}