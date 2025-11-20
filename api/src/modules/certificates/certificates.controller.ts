import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CertificatesService } from './certificates.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('certificates')
@ApiBearerAuth()
@Controller('certificates')
export class CertificatesController {
  constructor(private readonly certificatesService: CertificatesService) {}

  @Get()
  @Roles('super_admin', 'admin', 'professor', 'supervisor')
  @ApiOperation({ summary: 'Get all certificates' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Certificates retrieved successfully',
  })
  async findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Req() req: any,
  ) {
    const result = await this.certificatesService.findAll(req.user.workspaceId, page, limit);
    return {
      success: true,
      data: result,
      message: 'Certificates retrieved successfully',
    };
  }

  @Get(':id')
  @Roles('super_admin', 'admin', 'professor', 'supervisor')
  @ApiOperation({ summary: 'Get certificate by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Certificate retrieved successfully',
  })
  async findOne(@Param('id') id: string, @Req() req: any) {
    const certificate = await this.certificatesService.findOne(id, req.user.workspaceId);
    return {
      success: true,
      data: certificate,
      message: 'Certificate retrieved successfully',
    };
  }

  @Post()
  @Roles('super_admin', 'admin', 'professor')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new certificate' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Certificate created successfully',
  })
  async create(@Body() createCertificateDto: any, @Req() req: any) {
    const certificate = await this.certificatesService.create(createCertificateDto, req.user.workspaceId);
    return {
      success: true,
      data: certificate,
      message: 'Certificate created successfully',
    };
  }

  @Put(':id')
  @Roles('super_admin', 'admin', 'professor')
  @ApiOperation({ summary: 'Update certificate' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Certificate updated successfully',
  })
  async update(@Param('id') id: string, @Body() updateCertificateDto: any, @Req() req: any) {
    const certificate = await this.certificatesService.update(id, updateCertificateDto, req.user.workspaceId);
    return {
      success: true,
      data: certificate,
      message: 'Certificate updated successfully',
    };
  }

  @Post('generate/:participantId')
  @Roles('super_admin', 'admin', 'professor')
  @ApiOperation({ summary: 'Generate certificate for participant' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Certificate generated successfully',
  })
  async generateCertificate(@Param('participantId') participantId: string, @Req() req: any) {
    const certificate = await this.certificatesService.generateCertificate(participantId, req.user.workspaceId);
    return {
      success: true,
      data: certificate,
      message: 'Certificate generated successfully',
    };
  }

  @Get(':id/download')
  @Roles('super_admin', 'admin', 'professor', 'supervisor')
  @ApiOperation({ summary: 'Download certificate' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Certificate download information retrieved successfully',
  })
  async downloadCertificate(@Param('id') id: string, @Req() req: any) {
    const result = await this.certificatesService.downloadCertificate(id, req.user.workspaceId);
    return {
      success: true,
      data: result,
      message: 'Certificate download information retrieved successfully',
    };
  }
}