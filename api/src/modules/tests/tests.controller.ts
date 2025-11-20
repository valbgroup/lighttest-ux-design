import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Req, HttpCode, HttpStatus, HttpException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { TestsService } from './tests.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('tests')
@ApiBearerAuth()
@Controller('tests')
export class TestsController {
  constructor(private readonly testsService: TestsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all tests' })
  async findAll(
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: string,
  ) {
    const result = await this.testsService.findAll(
      req.user?.workspaceId || 'test-workspace',
      page,
      limit,
      status,
    );
    return {
      success: true,
      data: result,
      message: 'Tests retrieved successfully',
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get test by ID' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const test = await this.testsService.findOne(id, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      data: test,
      message: 'Test retrieved successfully',
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @ApiOperation({ summary: 'Create new test' })
  async create(@Body() createTestDto: any, @Req() req: any) {
    // Get user ID from JWT token - it should be in the 'sub' field
    const userId = req.user?.sub || req.user?.id;
    
    if (!userId) {
      throw new HttpException('User ID not found in authentication token', HttpStatus.UNAUTHORIZED);
    }
    
    const test = await this.testsService.create(
      createTestDto,
      userId,
      req.user?.workspaceId || 'test-workspace',
    );
    return {
      success: true,
      data: test,
      message: 'Test created successfully',
    };
  }

  @Put(':id')
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @ApiOperation({ summary: 'Update test' })
  async update(@Param('id') id: string, @Body() updateTestDto: any, @Req() req: any) {
    const test = await this.testsService.update(id, updateTestDto, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      data: test,
      message: 'Test updated successfully',
    };
  }

  @Delete(':id')
  @Roles('super_admin', 'admin', 'content_creator')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete test' })
  async remove(@Param('id') id: string, @Req() req: any) {
    await this.testsService.remove(id, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      message: 'Test deleted successfully',
    };
  }

  @Post(':id/duplicate')
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @ApiOperation({ summary: 'Duplicate test' })
  async duplicate(@Param('id') id: string, @Req() req: any) {
    if (!req.user?.id) {
      throw new HttpException(
        'User ID not found in request',
        HttpStatus.UNAUTHORIZED
      );
    }
    
    if (!req.user?.workspaceId) {
      throw new HttpException(
        'Workspace ID not found in request',
        HttpStatus.BAD_REQUEST
      );
    }

    const test = await this.testsService.duplicate(
      id,
      req.user.id,
      req.user.workspaceId,
    );
    return {
      success: true,
      data: test,
      message: 'Test duplicated successfully',
    };
  }

  @Patch(':id/status')
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @ApiOperation({ summary: 'Update test status' })
  async updateStatus(
    @Param('id') id: string,
    @Body() statusData: any,
    @Req() req: any,
  ) {
    const test = await this.testsService.updateStatus(id, statusData, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      data: test,
      message: 'Test status updated successfully',
    };
  }

  @Post(':id/publish')
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @ApiOperation({ summary: 'Publish test' })
  async publish(@Param('id') id: string, @Req() req: any) {
    const test = await this.testsService.updateStatus(id, { status: 'published' }, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      data: test,
      message: 'Test published successfully',
    };
  }

  @Get(':id/statistics')
  @ApiOperation({ summary: 'Get test statistics' })
  async getStatistics(@Param('id') id: string, @Req() req: any) {
    const statistics = await this.testsService.getStatistics(id, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      data: statistics,
      message: 'Test statistics retrieved successfully',
    };
  }

  @Get(':id/questions')
  @ApiOperation({ summary: 'Get test questions' })
  async getQuestions(
    @Param('id') id: string,
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 50,
  ) {
    const questions = await this.testsService.getQuestions(id, req.user?.workspaceId || 'test-workspace', page, limit);
    return {
      success: true,
      data: questions,
      message: 'Test questions retrieved successfully',
    };
  }

  @Post(':id/questions')
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @ApiOperation({ summary: 'Add question to test' })
  async addQuestion(
    @Param('id') id: string,
    @Body() questionData: any,
    @Req() req: any,
  ) {
    const question = await this.testsService.addQuestion(id, questionData, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      data: question,
      message: 'Question added to test successfully',
    };
  }

  @Delete(':id/questions/:questionId')
  @Roles('super_admin', 'admin', 'content_creator', 'instructor')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove question from test' })
  async removeQuestion(
    @Param('id') id: string,
    @Param('questionId') questionId: string,
    @Req() req: any,
  ) {
    await this.testsService.removeQuestion(id, questionId, req.user?.workspaceId || 'test-workspace');
    return {
      success: true,
      message: 'Question removed from test successfully',
    };
  }
}