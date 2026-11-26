-- CreateTable
CREATE TABLE "operation_type_conditions" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "operation_type_conditions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "operation_type_has_conditions" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "operation_type_condition_id" TEXT,
    "operation_type_id" TEXT,

    CONSTRAINT "operation_type_has_conditions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "operation_type_conditions_name_key" ON "operation_type_conditions"("name");

-- AddForeignKey
ALTER TABLE "operation_type_has_conditions" ADD CONSTRAINT "operation_type_has_conditions_operation_type_condition_id_fkey" FOREIGN KEY ("operation_type_condition_id") REFERENCES "operation_type_conditions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "operation_type_has_conditions" ADD CONSTRAINT "operation_type_has_conditions_operation_type_id_fkey" FOREIGN KEY ("operation_type_id") REFERENCES "operation_types"("id") ON DELETE SET NULL ON UPDATE CASCADE;
