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
import { StockInssuanceConditionsService } from './stock-inssuance-conditions.service';
import { CreateStockInssuanceDto } from './dto/create-stock-inssuance-condition.dto';
import { UpdateStockInssuanceDto } from './dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '../auth/guard';

@ApiBearerAuth('access-token')
@UseGuards(JwtGuard)
@ApiTags("StockInssuanceConditions / Condition d'émission d'actions")
@Controller('stock-inssuance-conditions')
export class StockInssuanceConditionsController {
  constructor(
    private readonly stockInssuanceConditionsService: StockInssuanceConditionsService,
  ) {}

  @ApiOperation({
    summary:
      "This API fetches all stock insuances conditions // Conditions d'émission d'action",
  })
  @Get()
  get(
    @Query('page', new ParseIntPipe()) page: number,
    @Query('limit', new ParseIntPipe()) limit: number,
  ) {
    return this.stockInssuanceConditionsService.fetch(page, limit);
  }

  @ApiOperation({
    summary:
      "This API fetches a given stock insuances conditions by its id // Conditions d'émission d'action",
  })
  @Get(':id')
  fetchbById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.stockInssuanceConditionsService.fetchbById(id);
  }

  @ApiOperation({
    summary: 'This API updates stock insuances conditions',
  })
  @Put(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body(ValidationPipe) dto: UpdateStockInssuanceDto,
  ) {
    return this.stockInssuanceConditionsService.update(id, dto);
  }

  @ApiOperation({
    summary: 'This API creates stock insuances conditions',
  })
  @Post()
  create(@Body(ValidationPipe) dto: CreateStockInssuanceDto) {
    return this.stockInssuanceConditionsService.create(dto);
  }
}
