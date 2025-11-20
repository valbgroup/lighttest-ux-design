import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Req, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { UsersService, CreateUserDto, UpdateUserDto } from './users.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  async findAll(
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const result = await this.usersService.findAll(req.user, page, limit);
    return {
      success: true,
      data: result.data,
      pagination: result.pagination,
      message: 'Users retrieved successfully',
    };
  }

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  async getProfile(@Req() req: any) {
    const user = await this.usersService.findProfile(req.user);
    return {
      success: true,
      data: user,
      message: 'User profile retrieved successfully',
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const userId = parseInt(id, 10);
    const user = await this.usersService.findOne(req.user, userId);
    return {
      success: true,
      data: user,
      message: 'User retrieved successfully',
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new user' })
  async create(@Body() createUserDto: any, @Req() req: any) {
    const user = await this.usersService.create(
      req.user,
      createUserDto,
    );
    return {
      success: true,
      data: user,
      message: 'User created successfully',
    };
  }

  @Put('profile')
  @ApiOperation({ summary: 'Update current user profile' })
  async updateProfile(@Body() updateUserDto: UpdateUserDto, @Req() req: any) {
    const user = await this.usersService.updateProfile(req.user, updateUserDto);
    return {
      success: true,
      data: user,
      message: 'User profile updated successfully',
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user' })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto, @Req() req: any) {
    const userId = parseInt(id, 10);
    const user = await this.usersService.update(req.user, userId, updateUserDto);
    return {
      success: true,
      data: user,
      message: 'User updated successfully',
    };
  }

  @Patch(':id/status')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update user status' })
  async updateStatus(@Param('id') id: string, @Body() statusData: any, @Req() req: any) {
    const userId = parseInt(id, 10);
    const user = await this.usersService.updateStatus(req.user, userId, statusData.status);
    return {
      success: true,
      data: user,
      message: 'User status updated successfully',
    };
  }

  @Delete(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete user' })
  async remove(@Param('id') id: string, @Req() req: any) {
    const userId = parseInt(id, 10);
    await this.usersService.remove(req.user, userId);
    return {
      success: true,
      message: 'User deleted successfully',
    };
  }
}