/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',

  roots: ['<rootDir>src/tests'],

  testMatch: ['**/*.test.ts'],

  clearMocks: true,

  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/server.ts',
    '!src/infrastructure/config/**',
  ],

  coverageDirectory: 'coverage',

  setupFiles: ['<rootDir>src/tests/setup/loadEnv.ts'],
};
