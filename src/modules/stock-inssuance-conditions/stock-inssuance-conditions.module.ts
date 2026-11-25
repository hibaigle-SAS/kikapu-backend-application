import { Module } from '@nestjs/common';
import { StockInssuanceConditionsController } from './stock-inssuance-conditions.controller';
import { StockInssuanceConditionsService } from './stock-inssuance-conditions.service';

@Module({
  controllers: [StockInssuanceConditionsController],
  providers: [StockInssuanceConditionsService]
})
export class StockInssuanceConditionsModule {}
