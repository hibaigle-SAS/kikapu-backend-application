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
import { CreateOperationTypeConditionDto } from './dto';
import { UpdateOperationTypeConditionDto } from './dto/update-operation-type-condition.dto';
import { OperationTypeConditionsService } from './operation-type-conditions.service';
import { JwtGuard } from '../auth/guard';

@ApiBearerAuth('access-token')
@UseGuards(JwtGuard)
@Controller('operation-type-conditions')
export class OperationTypeConditionsController {
  constructor(
    private readonly operationTypeConditionsService: OperationTypeConditionsService,
  ) {}

  @ApiOperation({
    summary: 'This API fetches all operation type conditions',
  })
  @Get()
  get(
    @Query('page', new ParseIntPipe()) page: number,
    @Query('limit', new ParseIntPipe()) limit: number,
  ) {
    return this.operationTypeConditionsService.fetch(page, limit);
  }

  @ApiOperation({
    summary: 'This API fetches a given operation type condition',
  })
  @Get(':id')
  fetchbById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.operationTypeConditionsService.fetchById(id);
  }

  @ApiOperation({
    summary: 'This API updates operation type conditions',
  })
  @Put(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body(ValidationPipe) dto: UpdateOperationTypeConditionDto,
  ) {
    return this.operationTypeConditionsService.update(id, dto);
  }

  @ApiOperation({
    summary: 'This API creates operation type conditions',
  })
  @Post()
  create(@Body(ValidationPipe) dto: CreateOperationTypeConditionDto) {
    return this.operationTypeConditionsService.create(dto);
  }
}
