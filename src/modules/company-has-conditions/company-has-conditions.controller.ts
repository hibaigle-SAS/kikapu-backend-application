import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../auth/guard';
import { CompanyHasConditionsService } from './company-has-conditions.service';
import {
  CreateCompanyHasConditionDto,
  UpdateCompanyHasConditionDto,
} from './dto';

@ApiBearerAuth('access-token')
@UseGuards(JwtGuard)
@Controller('company-has-conditions')
export class CompanyHasConditionsController {
  constructor(
    private readonly companyHasConditionsService: CompanyHasConditionsService,
  ) {}

  @ApiOperation({
    summary: 'This API fetches all company conditions',
  })
  @Get()
  get(
    @Query('page', new ParseIntPipe()) page: number,
    @Query('limit', new ParseIntPipe()) limit: number,
  ) {
    return this.companyHasConditionsService.fetch(page, limit);
  }

  @ApiOperation({
    summary: 'Attach stock inssuance conditions to a company',
  })
  @Get(':id')
  fetchbById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.companyHasConditionsService.fetchById(id);
  }

  @ApiOperation({
    summary: 'This API creates company conditions',
  })
  @Post()
  create(@Body(ValidationPipe) dto: CreateCompanyHasConditionDto) {
    return this.companyHasConditionsService.create(dto);
  }

  @Put()
  @ApiOperation({
    summary: 'Replace the stock inssuance conditions of a company',
  })
  update(@Body() dto: UpdateCompanyHasConditionDto) {
    return this.companyHasConditionsService.update(dto);
  }
}
