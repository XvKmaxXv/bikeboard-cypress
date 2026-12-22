require('dotenv').config({ quiet: true })
const { defineConfig } = require('cypress')
const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL,
    viewportWidth: 1920,
    viewportHeight: 1080,
    video: true,
    allowCypressEnv: false,
    defaultBrowser: 'chrome',
    setupNodeEvents(on, config) {
      cypressGrepPlugin(config)
      return config
    }
  }
})
