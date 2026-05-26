const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 120000,
    requestTimeout: 15000,
    retries: {
      runMode: 3,
      openMode: 1,
    },
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'edge') {
          launchOptions.args.push('--disable-features=msAutofillPasswordSync')
          launchOptions.args.push('--disable-autofill-keyboard-accessory-view')
          launchOptions.args.push('--disable-save-password-bubble')
          launchOptions.args.push('--disable-single-click-autofill')
        }
        return launchOptions
      })
    },
  },
})