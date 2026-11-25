import { Module } from '@nestjs/common';
import { CompanyHasConditionsController } from './company-has-conditions.controller';
import { CompanyHasConditionsService } from './company-has-conditions.service';

@Module({
  controllers: [CompanyHasConditionsController],
  providers: [CompanyHasConditionsService]
})
export class CompanyHasConditionsModule {}
