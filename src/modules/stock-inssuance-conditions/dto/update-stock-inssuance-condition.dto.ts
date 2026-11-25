import { PartialType } from '@nestjs/swagger';
import { CreateStockInssuanceDto } from './create-stock-inssuance-condition.dto';

export class UpdateStockInssuanceDto extends PartialType(
  CreateStockInssuanceDto,
) {}
