/*
  Warnings:

  - You are about to drop the column `active` on the `Voucher` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "image" TEXT;

-- AlterTable
ALTER TABLE "public"."Voucher" DROP COLUMN "active",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;
