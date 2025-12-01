import { EyesFixture } from '@applitools/eyes-playwright/fixture';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig<EyesFixture>({
  testDir: './tests',
  fullyParallel: true,
  reporter: '@applitools/eyes-playwright/reporter',
  use: {
    eyesConfig: {
      type: 'ufg',
    },
  },
  projects: [
    {
      name: 'baseline-creation',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://applitools.github.io/demo/',
        eyesConfig: {
          batch: {
            name: 'Playwright UFG Example - Baseline Creation',
            id: new Date().toString() + " baseline-creation",
          },
          saveFailedTests: true,
        }
      },
    },
    {
      name: 'regression-test',
      dependencies: ['baseline-creation'], // ensure baseline is created first
      use: {
        ...devices['Desktop Firefox'],
        baseURL: 'https://demo.applitools.com/',
        eyesConfig: {
          batch: {
            name: 'Playwright UFG Example - Regression Test',
            id: new Date().toString() + " regression-test",
          },
          failTestsOnDiff: 'afterAll',
        },
      },
    },
  ],
});
