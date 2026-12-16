const {defineConfig} = require('cypress');

// Override baseUrl and env values with CYPRESS_* environment variables, such as
// CYPRESS_BASE_URL or CYPRESS_CP_PASSWORD, and expose values with --expose.
module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://spoke-and-chain.ddev.site/',
    scrollBehavior: 'nearest',
    video: false,
    setupNodeEvents(on) {
      let debuggingPort;

      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push('--ignore-certificate-errors');
          debuggingPort = launchOptions.args
            .find((arg) => arg.startsWith('--remote-debugging-port='))
            ?.split('=')[1];
        }

        return launchOptions;
      });

      on('task', {
        // Audits a page in the browser Cypress launched, and returns the
        // categories that scored below their thresholds.
        async lighthouse({url, thresholds}) {
          const {default: lighthouse} = await import('lighthouse');
          const {lhr} = await lighthouse(url, {
            port: debuggingPort,
            onlyCategories: Object.keys(thresholds),
            formFactor: 'desktop',
            screenEmulation: {disabled: true},
            logLevel: 'error',
          });

          return Object.entries(thresholds)
            .map(([category, minimum]) => [category, Math.round(lhr.categories[category].score * 100), minimum])
            .filter(([, score, minimum]) => score < minimum)
            .map(([category, score, minimum]) => `${category}: ${score} (minimum ${minimum})`);
        },
      });
    },
  },
  expose: {
    CP_TRIGGER: 'admin',
    LIGHTHOUSE_THRESHOLDS: {
      accessibility: 90,
    },
  },
  env: {
    // The local admin .agents/setup creates. Elsewhere, create one with `php craft users/create --admin`.
    CP_LOGIN: 'admin@example.com',
    CP_PASSWORD: 'password',
  },
});
