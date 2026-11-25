import { DatabaseService } from '@/database/database.service';
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { StockInssuancePeriodicity } from 'generated/prisma/enums';
import { UpdateStockInssuanceDto } from './dto';
import { CreateStockInssuanceDto } from './dto/create-stock-inssuance-condition.dto';

@Injectable()
export class StockInssuanceConditionsService {
  private readonly logger = new Logger(StockInssuanceConditionsService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async fetch(page: number, limit: number) {
    const count = await this.databaseService.stockInssuanceConditions.count();
    const result = await this.databaseService.stockInssuanceConditions.findMany(
      {
        take: limit,
        skip: (page - 1) * limit,
        orderBy: {
          createdAt: 'desc',
        },
      },
    );

    return {
      count,
      data: result,
    };
  }

  async fetchbById(id: string) {
    const result =
      await this.databaseService.stockInssuanceConditions.findUnique({
        where: { id },
      });

    return result;
  }

  async create(dto: CreateStockInssuanceDto) {
    try {
      const result = await this.databaseService.stockInssuanceConditions.create(
        {
          data: {
            name: dto.name,
            periodicity: dto.periodicity as StockInssuancePeriodicity,
          },
        },
      );
      return result;
    } catch (error) {
      this.logger.error(error);
      if (error instanceof PrismaClientKnownRequestError) {
        if (error?.code === 'P2002') {
          if (error.meta?.target[0] === 'name')
            throw new ConflictException('Nom déjà utilisé');
        } else {
          throw new InternalServerErrorException(error);
        }
      }
    }
  }

  async update(id: string, dto: UpdateStockInssuanceDto) {
    try {
      const { name, periodicity } = dto;

      const result = await this.databaseService.stockInssuanceConditions.update(
        {
          data: {
            ...(name !== undefined && { name }),
            ...(periodicity !== undefined && {
              periodicity: dto.periodicity as StockInssuancePeriodicity,
            }),
          },
          where: { id },
        },
      );
      return result;
    } catch (error) {
      this.logger.error(error);
      if (error instanceof PrismaClientKnownRequestError) {
        if (error?.code === 'P2002') {
          if (error.meta?.target[0] === 'name')
            throw new ConflictException('Nom déjà utilisé');
        } else {
          throw new InternalServerErrorException(error);
        }
      }
    }
  }
}
