const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter', // রিপোর্টের জন্য কনফিগারেশন
  e2e: {
    baseUrl: 'https://www.rokomari.com',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on); // রিপোর্ট প্লাগিন
    },
    defaultCommandTimeout: 10000, // ওয়েবসাইটের স্লো লোডিং হ্যান্ডেল করার জন্য
  },
});