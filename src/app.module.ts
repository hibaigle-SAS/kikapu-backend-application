import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AccessLevelModule } from './modules/access-level/access-level.module';
import { AuthModule } from './modules/auth/auth.module';
import { JwtStrategy } from './modules/auth/strategy';
import { CurrenciesModule } from './modules/currencies/currencies.module';
import { UsersModule } from './modules/users/users.module';
import { MorganMiddleware } from './middlewares';
import { ProfessionsModule } from './modules/professions/professions.module';
import { UserTypesModule } from './modules/user-types/user-types.module';
import { CompanyTypesModule } from './modules/company-types/company-types.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { AssetTypesModule } from './modules/asset-types/asset-types.module';
import { CompanyEvaluationsModule } from './modules/company-evaluations/company-evaluations.module';
import { ActionTypesModule } from './modules/action-types/action-types.module';
import { ActionCategoriesModule } from './modules/action-categories/action-categories.module';
import { ActionsModule } from './modules/actions/actions.module';
import { NeedsModule } from './modules/needs/needs.module';
import { NeedTypesModule } from './modules/need-types/need-types.module';
import { StockInssuanceConditionsModule } from './modules/stock-inssuance-conditions/stock-inssuance-conditions.module';
import { CompanyHasConditionsModule } from './modules/company-has-conditions/company-has-conditions.module';
import { OperationTypesModule } from './modules/operation-types/operation-types.module';
import { OperationTypeConditionsModule } from './modules/operation-type-conditions/operation-type-conditions.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    AccessLevelModule,
    AuthModule,
    UsersModule,
    CurrenciesModule,
    ProfessionsModule,
    UserTypesModule,
    CompanyTypesModule,
    CompaniesModule,
    AssetTypesModule,
    CompanyEvaluationsModule,
    ActionTypesModule,
    ActionCategoriesModule,
    ActionsModule,
    NeedsModule,
    NeedTypesModule,
    StockInssuanceConditionsModule,
    CompanyHasConditionsModule,
    OperationTypesModule,
    OperationTypeConditionsModule,
  ],
  providers: [JwtStrategy],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(MorganMiddleware).forRoutes('*');
  }
}
