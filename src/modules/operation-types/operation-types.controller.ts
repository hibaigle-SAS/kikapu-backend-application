import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { OperationTypesService } from './operation-types.service';
import { ApiOperation } from '@nestjs/swagger';
import { CreateOperationTypeDto } from './dto';

@Controller('operation-types')
export class OperationTypesController {
  constructor(private readonly operationTypesService: OperationTypesService) {}

  @ApiOperation({
    summary: 'This API fetches all operation types',
  })
  @Get()
  get(
    @Query('page', new ParseIntPipe()) page: number,
    @Query('limit', new ParseIntPipe()) limit: number,
  ) {
    return this.operationTypesService.fetch(page, limit);
  }

  @ApiOperation({
    summary: 'This API fetches a given operation type by its id',
  })
  @Get(':id')
  fetchbById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.operationTypesService.fetchbById(id);
  }

  @ApiOperation({
    summary: 'This API creates operation types',
  })
  @Post()
  create(@Body(ValidationPipe) dto: CreateOperationTypeDto) {
    return this.operationTypesService.create(dto);
  }
}
