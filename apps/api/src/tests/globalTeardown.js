require('dotenv/config')

const { PrismaClient } = require('@prisma/client')

module.exports = async function globalTeardown(globalConfig) {
  const maxWorkers = globalConfig.maxWorkers || 1
  const baseUrl = process.env.TEST_DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eartraining_test'

  const admin = new PrismaClient({ datasources: { db: { url: baseUrl } } })

  for (let workerId = 1; workerId <= maxWorkers; workerId++) {
    await admin.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "test_worker_${workerId}" CASCADE`)
  }

  await admin.$disconnect()
}
