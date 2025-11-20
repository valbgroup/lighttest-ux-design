import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('tickets')
@ApiBearerAuth()
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Get all support tickets' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Tickets retrieved successfully',
  })
  async findAll(
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: string,
  ) {
    const result = await this.ticketsService.findAll(req.user.workspaceId, page, limit, status);
    return {
      success: true,
      data: result,
      message: 'Tickets retrieved successfully',
    };
  }

  @Get(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Get ticket by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Ticket retrieved successfully',
  })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const ticket = await this.ticketsService.findOne(id, req.user.workspaceId);
    return {
      success: true,
      data: ticket,
      message: 'Ticket retrieved successfully',
    };
  }

  @Post()
  @Roles('super_admin', 'admin', 'business_admin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new support ticket' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Ticket created successfully',
  })
  async create(@Body() createTicketDto: any, @Req() req: any) {
    const ticket = await this.ticketsService.create(createTicketDto, req.user.workspaceId, req.user.sub);
    return {
      success: true,
      data: ticket,
      message: 'Ticket created successfully',
    };
  }

  @Put(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update ticket' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Ticket updated successfully',
  })
  async update(@Param('id') id: string, @Body() updateTicketDto: any, @Req() req: any) {
    const ticket = await this.ticketsService.update(id, updateTicketDto, req.user.workspaceId);
    return {
      success: true,
      data: ticket,
      message: 'Ticket updated successfully',
    };
  }

  @Patch(':id/status')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update ticket status' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Ticket status updated successfully',
  })
  async updateStatus(@Param('id') id: string, @Body() statusData: any, @Req() req: any) {
    const ticket = await this.ticketsService.updateStatus(id, statusData, req.user.workspaceId);
    return {
      success: true,
      data: ticket,
      message: 'Ticket status updated successfully',
    };
  }

  @Delete(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete ticket' })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Ticket deleted successfully',
  })
  async remove(@Param('id') id: string, @Req() req: any) {
    await this.ticketsService.remove(id, req.user.workspaceId);
    return {
      success: true,
      message: 'Ticket deleted successfully',
    };
  }
}