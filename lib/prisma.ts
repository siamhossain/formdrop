// lib/prisma.ts (recommended way to instantiate a single client instance)
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg'; // Example for PostgreSQL
import 'dotenv/config'; // Load environment variables

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter }); // Pass the adapter to the constructor

export default prisma;
