import { Controller, Get, Query, Param, Req, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Dashboard statistics retrieved successfully',
  })
  async getDashboardStats(@Req() req: any) {
    const stats = await this.analyticsService.getDashboardStats(req.user);
    return {
      success: true,
      data: stats,
      message: 'Dashboard statistics retrieved successfully',
    };
  }

  @Get('tests')
  @Roles('super_admin', 'admin', 'professor', 'supervisor')
  @ApiOperation({ summary: 'Get test analytics' })
  @ApiQuery({ name: 'testId', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Test analytics retrieved successfully',
  })
  async getTestAnalytics(
    @Query('testId') testId: string,
    @Req() req: any,
  ) {
    const analytics = await this.analyticsService.getTestAnalytics(
      req.user,
      testId,
    );
    return {
      success: true,
      data: analytics,
      message: 'Test analytics retrieved successfully',
    };
  }

  @Get('participants')
  @Roles('super_admin', 'admin', 'professor', 'supervisor')
  @ApiOperation({ summary: 'Get participant analytics' })
  @ApiQuery({ name: 'participantId', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Participant analytics retrieved successfully',
  })
  async getParticipantAnalytics(
    @Query('participantId') participantId: string,
    @Req() req: any,
  ) {
    const analytics = await this.analyticsService.getParticipantAnalytics(
      req.user,
      participantId,
    );
    return {
      success: true,
      data: analytics,
      message: 'Participant analytics retrieved successfully',
    };
  }

  @Get('workspace')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Get workspace analytics' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Workspace analytics retrieved successfully',
  })
  async getWorkspaceAnalytics(@Req() req: any) {
    const analytics = await this.analyticsService.getWorkspaceAnalytics(req.user);
    return {
      success: true,
      data: analytics,
      message: 'Workspace analytics retrieved successfully',
    };
  }
}