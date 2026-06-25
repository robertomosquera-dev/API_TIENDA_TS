/*
  Warnings:

  - You are about to drop the column `isActive` on the `categories` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `products` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "categories" DROP COLUMN "isActive",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'ENABLE';

-- AlterTable
ALTER TABLE "products" DROP COLUMN "isActive",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'ENABLE';

-- AlterTable
ALTER TABLE "users" DROP COLUMN "isActive",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'ENABLE';
