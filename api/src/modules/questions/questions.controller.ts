import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request, HttpException, HttpStatus } from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { WorkspaceGuard } from '../../common/guards/workspace.guard';

@Controller('questions')
@UseGuards(JwtAuthGuard, WorkspaceGuard)
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Get()
  async findAll(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 50,
    @Query('domain') domain?: string,
    @Query('subdomain') subdomain?: string,
    @Query('skill') skill?: string,
    @Query('difficulty') difficulty?: string,
  ) {
    const filters = {
      domain,
      subdomain,
      skill,
      difficulty,
    };
    
    return this.questionsService.findAll(
      req.workspaceId ?? req.user.workspaceId,
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.questionsService.findOne(id, req.workspaceId ?? req.user.workspaceId);
  }

  @Post()
  async create(@Request() req, @Body() questionData: any) {
    // Get user ID from JWT token - it should be in the 'sub' field
    const userId = req.user?.sub || req.user?.id;
    
    if (!userId) {
      throw new HttpException('User ID not found in authentication token', HttpStatus.UNAUTHORIZED);
    }
    
    return this.questionsService.create(questionData, userId, req.workspaceId ?? req.user.workspaceId);
  }

  @Put(':id')
  async update(@Request() req, @Param('id') id: string, @Body() questionData: any) {
    return this.questionsService.update(id, questionData, req.workspaceId ?? req.user.workspaceId);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.questionsService.remove(id, req.user.workspaceId);
  }

  @Post('bulk')
  async bulkImport(@Request() req, @Body() questionsData: any[]) {
    // Get user ID from JWT token - it should be in the 'sub' field
    const userId = req.user?.sub || req.user?.id;
    
    if (!userId) {
      throw new HttpException('User ID not found in authentication token', HttpStatus.UNAUTHORIZED);
    }
    
    return this.questionsService.bulkImport(questionsData, userId, req.user.workspaceId);
  }

  @Post('export')
  async exportQuestions(@Request() req, @Body() exportData: any) {
    return this.questionsService.exportQuestions(exportData, req.user.workspaceId);
  }

  @Get('search')
  async searchQuestions(
    @Request() req,
    @Query('q') query?: string,
    @Query('domain') domain?: string,
    @Query('subdomain') subdomain?: string,
    @Query('skill') skill?: string,
    @Query('difficulty') difficulty?: string,
  ) {
    const filters = {
      query,
      domain,
      subdomain,
      skill,
      difficulty,
    };
    return this.questionsService.searchQuestions(filters, req.user.workspaceId);
  }
}