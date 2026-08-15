export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/*.test.ts'],
  setupFiles: ['./src/tests/setEnv.ts'],
  setupFilesAfterEnv: ['./src/tests/setup.ts'],
  globalSetup: './src/tests/globalSetup.js',
  globalTeardown: './src/tests/globalTeardown.js',
  testTimeout: 10000
}