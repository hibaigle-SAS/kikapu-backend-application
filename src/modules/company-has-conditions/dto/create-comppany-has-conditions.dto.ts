import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsUUID, ValidateNested } from 'class-validator';

export class CompanyHasCondition {
  @ApiProperty({
    example: 'a6d29235-868d-416c-86fb-076fa0ac0341',
  })
  @IsUUID()
  stockInssuanceConditionId: string;
}

export class CreateCompanyHasConditionDto {
  @ApiProperty({
    example: 'a6d29235-868d-416c-86fb-076fa0ac0341',
  })
  @IsUUID()
  companyId: string;

  @ApiProperty({
    type: [CompanyHasCondition],
  })
  @ValidateNested({ each: true })
  @Type(() => CompanyHasCondition)
  companyConditions: CompanyHasCondition[];
}
