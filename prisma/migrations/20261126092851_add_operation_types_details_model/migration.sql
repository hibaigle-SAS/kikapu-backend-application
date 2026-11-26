-- CreateTable
CREATE TABLE "operation_type_details" (
    "id" TEXT NOT NULL,
    "expiration_date" TIMESTAMP(3) NOT NULL,
    "operation_type_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "operation_type_details_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "operation_type_details" ADD CONSTRAINT "operation_type_details_operation_type_id_fkey" FOREIGN KEY ("operation_type_id") REFERENCES "operation_types"("id") ON DELETE SET NULL ON UPDATE CASCADE;
