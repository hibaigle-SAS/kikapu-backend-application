import { Module } from '@nestjs/common';
import { OperationTypeConditionsController } from './operation-type-conditions.controller';
import { OperationTypeConditionsService } from './operation-type-conditions.service';

@Module({
  controllers: [OperationTypeConditionsController],
  providers: [OperationTypeConditionsService]
})
export class OperationTypeConditionsModule {}
