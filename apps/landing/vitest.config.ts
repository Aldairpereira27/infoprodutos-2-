import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    env: {
      NEXT_PUBLIC_APP_ENV: 'development',
      NEXT_PUBLIC_SITE_URL: 'http://localhost:3000',
      NEXT_PUBLIC_MEMBER_APP_URL: 'http://localhost:3001',
      NEXT_PUBLIC_DEFAULT_LOCALE: 'es-419',
      NEXT_PUBLIC_CHECKOUT_URL: 'https://checkout.example.com/el-secreto-de-la-insulina',
      NEXT_PUBLIC_OFFER_PRICE_AMOUNT: '590',
      NEXT_PUBLIC_OFFER_CURRENCY: 'USD',
      NEXT_PUBLIC_ANALYTICS_DEBUG: 'false',
    },
  },
});
