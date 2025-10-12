const { defineConfig } = require("cypress");
const dotenv = require('dotenv');
dotenv.config();

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      config.env.success_username = process.env.SUCCESS_USERNAME;
      config.env.success_password = process.env.SUCCESS_PASSWORD;
      config.env.fail_username = process.env.FAIL_USERNAME;
      config.env.fail_password = process.env.FAIL_PASSWORD;

      return config;
    },
  },
});
