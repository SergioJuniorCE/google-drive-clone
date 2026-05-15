import { PrismaClient } from "@prisma/generated/client.js";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || "file:../data/app.db",
});

export const prisma = new PrismaClient({ adapter });
