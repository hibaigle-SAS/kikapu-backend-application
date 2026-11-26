// update-operation-type.dto.ts
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsOptional,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { CreateOperationTypeDto } from './create-operation-type.dto';

// A detail in the update payload can either reference an existing row (by id)
// or be brand new (no id).
export class UpdateOperationTypeDetailDto {
  @ApiPropertyOptional({
    description: 'Existing detail id. Omit to create a new detail.',
    example: 'a6d29235-868d-416c-86fb-076fa0ac0341',
  })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiProperty({ example: '2022-01-01T00:00:00.000Z' })
  @IsDateString()
  expirationDate: string;
}

export class UpdateOperationTypeDto extends PartialType(
  CreateOperationTypeDto,
) {
  @ApiPropertyOptional({ type: [UpdateOperationTypeDetailDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateOperationTypeDetailDto)
  details?: UpdateOperationTypeDetailDto[];
}
