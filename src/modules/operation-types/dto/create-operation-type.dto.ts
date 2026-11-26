import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CreateOperationTypeDto {
  @ApiProperty({
    example: '48c045ba-afc4-44ad-91bf-25d8b1a69092',
  })
  @IsString()
  createdById: '48c045ba-afc4-44ad-91bf-25d8b1a69092';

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
}
