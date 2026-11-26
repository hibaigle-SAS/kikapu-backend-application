import { DatabaseService } from '@/database/database.service';
import {
    ConflictException,
    Injectable,
    InternalServerErrorException,
    Logger,
} from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { CreateOperationTypeConditionDto } from './dto';
import { UpdateOperationTypeConditionDto } from './dto/update-operation-type-condition.dto';

@Injectable()
export class OperationTypeConditionsService {
  private readonly logger = new Logger(OperationTypeConditionsService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async fetch(page: number, limit: number) {
    const count = await this.databaseService.operationTypeConditions.count();
    const result = await this.databaseService.operationTypeConditions.findMany({
      take: limit,
      skip: (page - 1) * limit,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      count,
      data: result,
    };
  }

  async fetchById(id: string) {
    const result =
      await this.databaseService.operationTypeConditions.findUnique({
        where: { id },
      });

    return result;
  }

  async create(data: CreateOperationTypeConditionDto) {
    try {
      const result = await this.databaseService.operationTypeConditions.create({
        data: {
          name: data.name,
        },
      });
      return result;
    } catch (error) {
      this.logger.error(error);
      if (error instanceof PrismaClientKnownRequestError) {
        if (error?.code === 'P2002') {
          if (error.meta?.target[0] === 'name')
            throw new ConflictException('name déjà utilisé');
        } else {
          throw new InternalServerErrorException(error);
        }
      }
    }
  }

  async update(id: string, data: UpdateOperationTypeConditionDto) {
    const { name } = data;
    try {
      const result = await this.databaseService.operationTypeConditions.update({
        data: { name },
        where: { id },
      });
      return result;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
