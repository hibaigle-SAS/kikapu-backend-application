import { Controller, Get, ParseIntPipe, Query } from '@nestjs/common';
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
}
