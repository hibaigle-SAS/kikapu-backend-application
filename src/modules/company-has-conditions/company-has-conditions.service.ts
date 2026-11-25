import { DatabaseService } from '@/database/database.service';
import buildFilters from '@/tools/build-filters';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  CreateCompanyHasConditionDto,
  UpdateCompanyHasConditionDto,
} from './dto';

@Injectable()
export class CompanyHasConditionsService {
  private readonly logger = new Logger(CompanyHasConditionsService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async fetch(page: number, limit: number, companyId?: string) {
    try {
      const where = buildFilters({ companyId });
      const count = await this.databaseService.companyHasConditions.count({
        where,
      });
      const result = await this.databaseService.companyHasConditions.findMany({
        take: limit,
        skip: (page - 1) * limit,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          stockInssuanceCondition: true,
        },
        where,
      });

      return {
        count,
        data: result,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async fetchById(id: string) {
    try {
      const result = await this.databaseService.companyHasConditions.findUnique(
        {
          include: {
            stockInssuanceCondition: true,
          },
          where: { id },
        },
      );

      return result;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async create(dto: CreateCompanyHasConditionDto) {
    try {
      // Optionally verify the company exists first
      const company = await this.databaseService.companies.findUnique({
        where: { id: dto.companyId },
        select: { id: true },
      });
      if (!company) {
        throw new NotFoundException(`Entréprise inexistante`);
      }

      // Build the rows
      const rows = dto.companyConditions.map((c) => ({
        companyd: dto.companyId,
        stockInssuanceConditionId: c.stockInssuanceConditionId,
      }));

      return this.databaseService.companyHasConditions.createMany({
        data: rows,
        skipDuplicates: true, // relies on @@unique([companyd, stockInssuanceConditionId])
      });
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async update(dto: UpdateCompanyHasConditionDto) {
    try {
      const company = await this.databaseService.companies.findUnique({
        where: { id: dto.companyId },
        select: { id: true },
      });
      if (!company) {
        throw new NotFoundException(`Entreprise inexistante`);
      }

      // Deduplicate incoming IDs so a duplicate in the payload doesn't cause
      // extra churn in the diff below
      const incomingIds = [
        ...new Set(
          dto.companyConditions.map((c) => c.stockInssuanceConditionId),
        ),
      ];

      return await this.databaseService.$transaction(async (tx) => {
        // 1. Fetch what currently exists for this company
        const existing =
          await this.databaseService.companyHasConditions.findMany({
            where: { companyd: dto.companyId },
            select: { id: true, stockInssuanceConditionId: true },
          });

        const existingIds = existing.map((e) => e.stockInssuanceConditionId);

        // 2. Compute the diff
        const toAdd = incomingIds.filter((id) => !existingIds.includes(id));
        const toRemove = existingIds.filter((id) => !incomingIds.includes(id));

        // 3. Delete removed links
        if (toRemove.length > 0) {
          await tx.companyHasConditions.deleteMany({
            where: {
              companyd: dto.companyId,
              stockInssuanceConditionId: { in: toRemove },
            },
          });
        }

        // 4. Insert new links (skipDuplicates is belt-and-suspenders here)
        if (toAdd.length > 0) {
          await tx.companyHasConditions.createMany({
            data: toAdd.map((stockInssuanceConditionId) => ({
              companyd: dto.companyId,
              stockInssuanceConditionId,
            })),
            skipDuplicates: true,
          });
        }

        // 5. Return the final state
        return tx.companyHasConditions.findMany({
          where: { companyd: dto.companyId },
          include: { stockInssuanceCondition: true },
        });
      });
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
