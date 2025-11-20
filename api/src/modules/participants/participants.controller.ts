import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request, HttpException, HttpStatus } from '@nestjs/common';
import { ParticipantsService } from './participants.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { WorkspaceGuard } from '../../common/guards/workspace.guard';

@Controller('participants')
@UseGuards(JwtAuthGuard, WorkspaceGuard)
export class ParticipantsController {
  constructor(private readonly participantsService: ParticipantsService) {}

  @Get()
  async findAll(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 50,
  ) {
    return this.participantsService.findAll(
      req.user.workspaceId,
      parseInt(page.toString()),
      parseInt(limit.toString()),
    );
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.participantsService.findOne(id, req.user.workspaceId);
  }

  @Post()
  async create(@Request() req, @Body() participantData: any) {
    // Get user ID from JWT token - it should be in the 'sub' field
    const userId = req.user?.sub || req.user?.id;
    
    if (!userId) {
      throw new HttpException('User ID not found in authentication token', HttpStatus.UNAUTHORIZED);
    }
    
    return this.participantsService.create(participantData, userId, req.user.workspaceId);
  }

  @Put(':id')
  async update(@Request() req, @Param('id') id: string, @Body() participantData: any) {
    return this.participantsService.update(id, participantData, req.user.workspaceId);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.participantsService.remove(id, req.user.workspaceId);
  }

  @Get('sessions/:id/results')
  async getResults(@Request() req, @Param('id') sessionId: string) {
    return this.participantsService.getResults(sessionId, req.user.workspaceId);
  }
}