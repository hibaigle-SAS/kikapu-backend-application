/*
  Warnings:

  - A unique constraint covering the columns `[company_id,stock_inssuance_condition_id]` on the table `company_has_conditions` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "company_has_conditions_company_id_stock_inssuance_condition_key" ON "company_has_conditions"("company_id", "stock_inssuance_condition_id");
