import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsString
} from 'class-validator';
import { StockInssuancePeriodicity } from 'generated/prisma/enums';

export class CreateStockInssuanceDto {
  @ApiProperty({
    example: 'test name',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'MONTH',
    description: 'MONTH | YEAR',
  })
  @IsEnum(StockInssuancePeriodicity)
  periodicity: string;
}
