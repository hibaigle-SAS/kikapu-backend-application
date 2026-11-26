import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { OperationTypesService } from './operation-types.service';
import { ApiOperation } from '@nestjs/swagger';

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
}
