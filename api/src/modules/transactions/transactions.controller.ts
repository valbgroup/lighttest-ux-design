import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('transactions')
@ApiBearerAuth()
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Get all financial transactions' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Transactions retrieved successfully',
  })
  async findAll(
    @Req() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: string,
  ) {
    const result = await this.transactionsService.findAll(req.user.workspaceId, page, limit, status);
    return {
      success: true,
      data: result,
      message: 'Transactions retrieved successfully',
    };
  }

  @Get(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Get transaction by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Transaction retrieved successfully',
  })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const transaction = await this.transactionsService.findOne(id, req.user.workspaceId);
    return {
      success: true,
      data: transaction,
      message: 'Transaction retrieved successfully',
    };
  }

  @Post()
  @Roles('super_admin', 'admin', 'business_admin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new financial transaction' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Transaction created successfully',
  })
  async create(@Body() createTransactionDto: any, @Req() req: any) {
    const transaction = await this.transactionsService.create(createTransactionDto, req.user.workspaceId);
    return {
      success: true,
      data: transaction,
      message: 'Transaction created successfully',
    };
  }

  @Put(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update financial transaction' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Transaction updated successfully',
  })
  async update(@Param('id') id: string, @Body() updateTransactionDto: any, @Req() req: any) {
    const transaction = await this.transactionsService.update(id, updateTransactionDto, req.user.workspaceId);
    return {
      success: true,
      data: transaction,
      message: 'Transaction updated successfully',
    };
  }

  @Patch(':id/status')
  @Roles('super_admin', 'admin', 'business_admin')
  @ApiOperation({ summary: 'Update transaction status' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Transaction status updated successfully',
  })
  async updateStatus(@Param('id') id: string, @Body() statusData: any, @Req() req: any) {
    const transaction = await this.transactionsService.updateStatus(id, statusData, req.user.workspaceId);
    return {
      success: true,
      data: transaction,
      message: 'Transaction status updated successfully',
    };
  }

  @Delete(':id')
  @Roles('super_admin', 'admin', 'business_admin')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete financial transaction' })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Transaction deleted successfully',
  })
  async remove(@Param('id') id: string, @Req() req: any) {
    await this.transactionsService.remove(id, req.user.workspaceId);
    return {
      success: true,
      message: 'Transaction deleted successfully',
    };
  }
}