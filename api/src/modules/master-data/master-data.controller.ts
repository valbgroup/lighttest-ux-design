import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { MasterDataService } from './master-data.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('master-data')
@ApiBearerAuth()
@Controller('master-data')
export class MasterDataController {
  constructor(private readonly masterDataService: MasterDataService) {}

  // Domains
  @Get('domains')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all domains' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Domains retrieved successfully',
  })
  async getDomains(@Req() req: any) {
    const domains = await this.masterDataService.getDomains(req.user.workspaceId);
    return {
      success: true,
      data: domains,
      message: 'Domains retrieved successfully',
    };
  }

  @Post('domains')
  @Roles('super_admin', 'admin', 'content_creator')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create new domain' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Domain created successfully',
  })
  async createDomain(@Body() createDomainDto: any, @Req() req: any) {
    const domain = await this.masterDataService.createDomain(createDomainDto, req.user.workspaceId);
    return {
      success: true,
      data: domain,
      message: 'Domain created successfully',
    };
  }

  // Subdomains
  @Get('subdomains')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all subdomains' })
  @ApiQuery({ name: 'domainId', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Subdomains retrieved successfully',
  })
  async getSubdomains(
    @Query('domainId') domainId: string,
    @Req() req: any,
  ) {
    const subdomains = await this.masterDataService.getSubdomains(req.user.workspaceId, domainId);
    return {
      success: true,
      data: subdomains,
      message: 'Subdomains retrieved successfully',
    };
  }

  // Topics
  @Get('topics')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all topics' })
  @ApiQuery({ name: 'subdomainId', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Topics retrieved successfully',
  })
  async getTopics(
    @Query('subdomainId') subdomainId: string,
    @Req() req: any,
  ) {
    const topics = await this.masterDataService.getTopics(req.user.workspaceId, subdomainId);
    return {
      success: true,
      data: topics,
      message: 'Topics retrieved successfully',
    };
  }

  // Skills
  @Get('skills')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all skills' })
  @ApiQuery({ name: 'topicId', required: false, type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Skills retrieved successfully',
  })
  async getSkills(
    @Query('topicId') topicId: string,
    @Req() req: any,
  ) {
    const skills = await this.masterDataService.getSkills(req.user.workspaceId, topicId);
    return {
      success: true,
      data: skills,
      message: 'Skills retrieved successfully',
    };
  }

  // Branches
  @Get('branches')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all branches' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Branches retrieved successfully',
  })
  async getBranches(@Req() req: any) {
    const branches = await this.masterDataService.getBranches(req.user.workspaceId);
    return {
      success: true,
      data: branches,
      message: 'Branches retrieved successfully',
    };
  }

  // Tags
  @Get('tags')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all tags' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Tags retrieved successfully',
  })
  async getTags(@Req() req: any) {
    const tags = await this.masterDataService.getTags(req.user.workspaceId);
    return {
      success: true,
      data: tags,
      message: 'Tags retrieved successfully',
    };
  }

  // Difficulty Levels
  @Get('difficulty-levels')
  @Roles('super_admin', 'admin', 'professor', 'content_creator')
  @ApiOperation({ summary: 'Get all difficulty levels' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Difficulty levels retrieved successfully',
  })
  async getDifficultyLevels(@Req() req: any) {
    const levels = await this.masterDataService.getDifficultyLevels(req.user.workspaceId);
    return {
      success: true,
      data: levels,
      message: 'Difficulty levels retrieved successfully',
    };
  }
}