const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require(
    "@badeball/cypress-cucumber-preprocessor/esbuild"
);

module.exports = defineConfig({

  video: true,
  videoCompression: 32,
  trashAssetsBeforeRuns: true,
  screenshotOnRunFailure: true,

  retries: {
    runMode: 2,
    openMode: 0,
  },

  e2e: {
    baseUrl: "https://automationexercise.com",
    specPattern: "cypress/e2e/**/*.feature",
    viewportWidth: 1920,
    viewportHeight: 1080,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 120000,
    watchForFileChanges: false,

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
          "file:preprocessor",
          createBundler({
            plugins: [createEsbuildPlugin(config)],
          })
      );
      return config;
    },
  },
})