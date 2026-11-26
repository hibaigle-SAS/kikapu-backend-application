import { DatabaseService } from '@/database/database.service';
import { Injectable, Logger } from '@nestjs/common';
import { CreateOperationTypeDto } from './dto';
import {
  UpdateOperationTypeDetailDto,
  UpdateOperationTypeDto,
} from './dto/update-operation-type.dto';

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
      const { details, ...operationTypeFields } = dto;

      const result = await this.databaseService.operationTypes.create({
        data: {
          ...operationTypeFields,
          // If the client sends a date string, Prisma accepts it and converts
          // to DateTime automatically — no manual `new Date(...)` needed.
          operationTypeDetails: {
            create: details.map((d) => ({
              expirationDate: new Date(d.expirationDate),
            })),
          },
        },
        include: {
          operationTypeDetails: true, // return the created details too
        },
      });

      return result;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async update(id: string, dto: UpdateOperationTypeDto) {
    try {
      const { details, ...operationTypeFields } = dto;

      // Split details into "existing" and "new"
      const toUpdate = (details ?? []).filter(
        (d) => !!d.id,
      ) as (UpdateOperationTypeDetailDto & { id: string })[];
      const toCreate = (details ?? []).filter((d) => !d.id);

      const result = await this.databaseService.operationTypes.update({
        where: { id },
        data: {
          ...operationTypeFields,

          ...(details !== undefined && {
            operationTypeDetails: {
              // Remove all details not in the payload
              deleteMany: {
                id: { notIn: toUpdate.map((d) => d.id) },
              },
              // Update the ones that stayed
              update: toUpdate.map((d) => ({
                where: { id: d.id },
                data: { expirationDate: new Date(d.expirationDate) },
              })),
              // Create the brand new ones
              create: toCreate.map((d) => ({
                expirationDate: new Date(d.expirationDate),
              })),
            },
          }),
        },
        include: { operationTypeDetails: true },
      });

      return result;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
