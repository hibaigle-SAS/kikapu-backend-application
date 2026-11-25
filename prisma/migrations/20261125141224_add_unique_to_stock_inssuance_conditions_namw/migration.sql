/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `stock_inssuance_conditions` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "stock_inssuance_conditions_name_key" ON "stock_inssuance_conditions"("name");
