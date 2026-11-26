import { Module } from '@nestjs/common';
import { OperationTypesController } from './operation-types.controller';
import { OperationTypesService } from './operation-types.service';

@Module({
  controllers: [OperationTypesController],
  providers: [OperationTypesService]
})
export class OperationTypesModule {}
