import 'dotenv/config'

const workerId = process.env.JEST_WORKER_ID ?? '1'
const baseUrl = process.env.TEST_DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/eartraining_test'

const url = new URL(baseUrl)
url.searchParams.set('schema', `test_worker_${workerId}`)

process.env.DATABASE_URL = url.toString()
process.env.TEST_DATABASE_URL = url.toString()
