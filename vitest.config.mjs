import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    expect: { requireAssertions: true },
    globalSetup: './tests/server-setup.mjs',
    testTimeout: 20000,
  },
});
