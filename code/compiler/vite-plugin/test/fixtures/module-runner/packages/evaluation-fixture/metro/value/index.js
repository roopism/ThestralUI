globalThis.__thestraluiFixtureMetroFallbackUsed = true

throw new Error('ThestralUI package import used the TS-path Metro fallback')

Object.assign(module.exports, require('../../../cjs/value.cjs'))
