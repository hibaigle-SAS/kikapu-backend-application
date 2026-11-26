import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateOperationTypeConditionDto {
  @ApiProperty({
    example: 'test description',
  })
  @IsString()
  name: string;
}
