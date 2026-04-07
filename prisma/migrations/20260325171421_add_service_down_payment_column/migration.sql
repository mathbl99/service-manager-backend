/*
  Warnings:

  - Added the required column `downPayment` to the `Service` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "downPayment" DOUBLE PRECISION NOT NULL;
