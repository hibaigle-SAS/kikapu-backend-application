import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsString, ValidateNested } from 'class-validator';

class OperationTypeDetailDto {
  @ApiProperty({
    example: '2022-01-01 00:00:00',
  })
  @IsString()
  expirationDate: string;
}

export class CreateOperationTypeDto {
  @ApiProperty({
    example: '48c045ba-afc4-44ad-91bf-25d8b1a69092',
  })
  @IsString()
  createdById: string;

  @ApiProperty({
    example: 19,
  })
  @IsNumber()
  numberOfActions: number;

  @ApiProperty({
    example: 100.33,
  })
  @IsNumber()
  valueOfActions: number;

  @ApiProperty({
    example: 'test designation',
    maximum: 100,
  })
  @IsString()
  designation: string;

  @ApiProperty({
    example: false,
  })
  @IsString()
  validated: boolean;

  @ApiProperty({
    type: [OperationTypeDetailDto],
  })
  @ValidateNested({ each: true })
  @Type(() => OperationTypeDetailDto)
  details: OperationTypeDetailDto[];
}
