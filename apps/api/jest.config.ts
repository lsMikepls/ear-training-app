export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/*.test.ts'],
  setupFiles: ['./src/tests/setEnv.ts'],
  setupFilesAfterEnv: ['./src/tests/setup.ts'],
  testTimeout: 10000
}