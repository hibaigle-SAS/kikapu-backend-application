-- CreateEnum
CREATE TYPE "StockInssuancePeriodicity" AS ENUM ('month', 'year');

-- CreateTable
CREATE TABLE "stock_inssuance_conditions" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "periodicity" "StockInssuancePeriodicity" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stock_inssuance_conditions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_has_conditions" (
    "id" TEXT NOT NULL,
    "company_id" TEXT NOT NULL,
    "stock_inssuance_condition_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "company_has_conditions_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "company_has_conditions" ADD CONSTRAINT "company_has_conditions_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_has_conditions" ADD CONSTRAINT "company_has_conditions_stock_inssuance_condition_id_fkey" FOREIGN KEY ("stock_inssuance_condition_id") REFERENCES "stock_inssuance_conditions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
