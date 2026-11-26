-- CreateTable
CREATE TABLE "operation_types" (
    "id" TEXT NOT NULL,
    "numberOfActions" INTEGER NOT NULL,
    "valueOfActions" DOUBLE PRECISION NOT NULL,
    "designation" VARCHAR(100) NOT NULL,
    "validated" BOOLEAN NOT NULL,
    "created_by_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "operation_types_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "operation_types" ADD CONSTRAINT "operation_types_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
