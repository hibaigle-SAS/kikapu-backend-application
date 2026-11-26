import { DatabaseService } from '@/database/database.service';
import { Injectable, Logger } from '@nestjs/common';
import { CreateOperationTypeDto } from './dto';

@Injectable()
export class OperationTypesService {
  private readonly logger = new Logger(OperationTypesService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async fetch(page: number, limit: number) {
    const count = await this.databaseService.operationTypes.count();
    const result = await this.databaseService.operationTypes.findMany({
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

  async fetchbById(id: string) {
    const result = await this.databaseService.operationTypes.findUnique({
      where: { id },
    });

    return result;
  }

  async create(dto: CreateOperationTypeDto) {
    try {
      const result = await this.databaseService.operationTypes.create({
        data: dto,
      });
      return result;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async update(id: string, dto: CreateOperationTypeDto) {
    try {
      const {
        createdById,
        designation,
        numberOfActions,
        validated,
        valueOfActions,
      } = dto;
      const result = await this.databaseService.operationTypes.update({
        data: {
          ...(createdById !== undefined && { createdById }),
          ...(designation !== undefined && { designation }),
          ...(numberOfActions !== undefined && { numberOfActions }),
          ...(validated !== undefined && { validated }),
          ...(valueOfActions !== undefined && { valueOfActions }),
        },
        where: { id },
      });
      return result;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
