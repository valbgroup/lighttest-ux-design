import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { PlansService } from './plans.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('plans')
@ApiBearerAuth()
@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Get()
  @Roles('business_admin')
  @ApiOperation({ summary: 'Get all subscription plans' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Plans retrieved successfully',
  })
  async findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const result = await this.plansService.findAll(page, limit);
    return {
      success: true,
      data: result,
      message: 'Plans retrieved successfully',
    };
  }

  @Get(':id')
  @Roles('business_admin')
  @ApiOperation({ summary: 'Get plan by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Plan retrieved successfully',
  })
  async findOne(@Param('id') id: string) {
    const plan = await this.plansService.findOne(id);
    return {
      success: true,
      data: plan,
      message: 'Plan retrieved successfully',
    };
  }

  @Post()
  @Roles('business_admin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new subscription plan' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Plan created successfully',
  })
  async create(@Body() createPlanDto: any) {
    const plan = await this.plansService.create(createPlanDto);
    return {
      success: true,
      data: plan,
      message: 'Plan created successfully',
    };
  }

  @Put(':id')
  @Roles('business_admin')
  @ApiOperation({ summary: 'Update subscription plan' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Plan updated successfully',
  })
  async update(@Param('id') id: string, @Body() updatePlanDto: any) {
    const plan = await this.plansService.update(id, updatePlanDto);
    return {
      success: true,
      data: plan,
      message: 'Plan updated successfully',
    };
  }

  @Delete(':id')
  @Roles('business_admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete subscription plan' })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Plan deleted successfully',
  })
  async remove(@Param('id') id: string) {
    await this.plansService.remove(id);
    return {
      success: true,
      message: 'Plan deleted successfully',
    };
  }
}