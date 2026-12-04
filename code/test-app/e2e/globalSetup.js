const detoxGlobalSetup = require('detox/runners/jest/globalSetup')
const { buildCompilerFixturesForSelectedTests } = require('./compiler-fixtures')

module.exports = async (...args) => {
  if (process.env.W12_EMBEDDED_FIXTURES !== '1') buildCompilerFixturesForSelectedTests()
  return detoxGlobalSetup(...args)
}
