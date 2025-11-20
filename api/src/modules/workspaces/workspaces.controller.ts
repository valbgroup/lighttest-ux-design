import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { WorkspacesService } from './workspaces.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('workspaces')
@ApiBearerAuth()
@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly workspacesService: WorkspacesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all workspaces' })
  async findAll(
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: string,
  ) {
    const result = await this.workspacesService.findAll(
      req.user,
      page,
      limit,
      status,
    );
    return {
      success: true,
      data: result,
      message: 'Workspaces retrieved successfully',
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get workspace by ID' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const workspaceId = parseInt(id, 10);
    const workspace = await this.workspacesService.findOne(req.user, workspaceId);
    return {
      success: true,
      data: workspace,
      message: 'Workspace retrieved successfully',
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Create new workspace' })
  async create(@Body() createWorkspaceDto: any, @Req() req: any) {
    const workspace = await this.workspacesService.create(
      createWorkspaceDto,
      req.user?.id || 'test-user-id',
    );
    return {
      success: true,
      data: workspace,
      message: 'Workspace created successfully',
    };
  }

  @Put(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update workspace' })
  async update(@Param('id') id: string, @Body() updateWorkspaceDto: any, @Req() req: any) {
    const workspace = await this.workspacesService.update(id, updateWorkspaceDto);
    return {
      success: true,
      data: workspace,
      message: 'Workspace updated successfully',
    };
  }

  @Delete(':id')
  @Roles('super_admin', 'admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete workspace' })
  async remove(@Param('id') id: string, @Req() req: any) {
    await this.workspacesService.remove(id);
    return {
      success: true,
      message: 'Workspace deleted successfully',
    };
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Get workspace statistics' })
  async getStats(@Param('id') id: string, @Req() req: any) {
    const stats = await this.workspacesService.getStats(id);
    return {
      success: true,
      data: stats,
      message: 'Workspace statistics retrieved successfully',
    };
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'Get workspace members' })
  async getMembers(
    @Param('id') id: string,
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const members = await this.workspacesService.getMembers(id, page, limit);
    return {
      success: true,
      data: members,
      message: 'Workspace members retrieved successfully',
    };
  }

  @Post(':id/members')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Add member to workspace' })
  async addMember(
    @Param('id') id: string,
    @Body() memberData: any,
    @Req() req: any,
  ) {
    const member = await this.workspacesService.addMember(id, memberData);
    return {
      success: true,
      data: member,
      message: 'Member added to workspace successfully',
    };
  }

  @Put(':id/members/:userId')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update workspace member role' })
  async updateMemberRole(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() roleData: any,
    @Req() req: any,
  ) {
    const member = await this.workspacesService.updateMemberRole(id, userId, roleData);
    return {
      success: true,
      data: member,
      message: 'Member role updated successfully',
    };
  }

  @Delete(':id/members/:userId')
  @Roles('super_admin', 'admin', 'business_admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove member from workspace' })
  async removeMember(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Req() req: any,
  ) {
    await this.workspacesService.removeMember(id, userId);
    return {
      success: true,
      message: 'Member removed from workspace successfully',
    };
  }
}