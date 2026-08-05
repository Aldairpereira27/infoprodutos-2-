import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

/**
 * Alguns ambientes de execucao (ex.: sandboxes de CI com navegador
 * pre-instalado) fixam o Chromium em um caminho especifico, fora do
 * gerenciamento padrao do Playwright. Quando esse caminho existe, usamos
 * o binario local; caso contrario, deixamos o Playwright resolver o
 * navegador normalmente (comportamento padrao em qualquer outra maquina).
 */
const PRE_INSTALLED_CHROMIUM_PATH = '/opt/pw-browsers/chromium';
const executablePath = existsSync(PRE_INSTALLED_CHROMIUM_PATH)
  ? PRE_INSTALLED_CHROMIUM_PATH
  : undefined;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list']],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: executablePath ? { executablePath } : {},
      },
    },
  ],
  webServer: {
    command: `pnpm start -p ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
