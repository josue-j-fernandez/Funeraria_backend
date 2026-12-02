import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

// conexión a PostgreSQL
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL no está configurada");
}

// Start el adaptador de PostgreSQL.
const adapter = new PrismaPg({
  connectionString,
});

// Exportar de Prisma.
export const prisma = new PrismaClient({ adapter });