const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // Point this at your own app, e.g. APP_URL=http://localhost:3000 npx cypress run
    baseUrl: process.env.APP_URL || null,
    defaultCommandTimeout: 10000,
    supportFile: 'cypress/support/e2e.js',
  },
});
