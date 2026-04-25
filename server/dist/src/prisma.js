"use strict";
// server/src/prisma.ts - Mock Prisma client for development
// When DATABASE_URL is configured, replace this with: import { PrismaClient } from "@prisma/client"
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
// Create mock Prisma client that returns empty results
const createMockPrismaClient = () => ({
    user: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
        update: async (data) => data,
    },
    student: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    parent: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    counselor: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    school: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    notification: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
        update: async (data) => data,
    },
    subscription: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
        update: async (data) => data,
    },
    payment: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    performanceRecord: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    behaviorRecord: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    skillTest: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    guidance: {
        findUnique: async () => null,
        findMany: async () => [],
        create: async (data) => data,
    },
    $connect: async () => { },
    $disconnect: async () => { },
});
const globalForPrisma = global;
exports.prisma = globalForPrisma.prisma || createMockPrismaClient();
if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = exports.prisma;
}
exports.default = exports.prisma;
//# sourceMappingURL=prisma.js.map