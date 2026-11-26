import { PartialType } from '@nestjs/swagger';
import { CreateOperationTypeConditionDto } from './create-operation-type-condition.dto';

export class UpdateOperationTypeConditionDto extends PartialType(
  CreateOperationTypeConditionDto,
) {}
