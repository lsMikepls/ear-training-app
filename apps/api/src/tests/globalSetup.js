require('dotenv/config')

const path = require('path')
const { execSync } = require('child_process')
const { PrismaClient } = require('@prisma/client')

module.exports = async function globalSetup(globalConfig) {
  const maxWorkers = globalConfig.maxWorkers || 1
  const baseUrl = process.env.TEST_DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eartraining_test'
  const apiRoot = path.resolve(__dirname, '..', '..')

  const admin = new PrismaClient({ datasources: { db: { url: baseUrl } } })

  for (let workerId = 1; workerId <= maxWorkers; workerId++) {
    const schema = `test_worker_${workerId}`
    await admin.$executeRawUnsafe(`CREATE SCHEMA IF NOT EXISTS "${schema}"`)

    const workerUrl = new URL(baseUrl)
    workerUrl.searchParams.set('schema', schema)

    execSync('npx prisma db push --skip-generate --accept-data-loss', {
      cwd: apiRoot,
      env: { ...process.env, DATABASE_URL: workerUrl.toString() },
      stdio: 'inherit'
    })
  }

  await admin.$disconnect()
}
