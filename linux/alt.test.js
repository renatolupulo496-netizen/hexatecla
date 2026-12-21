const test = require('node:test')
const assert = require('node:assert/strict')
const convertir = require('./codigos')
test('ASCII imprimible completo', () => {
  for(let n=32;n<=126;n++) assert.equal(convertir(String(n)),String.fromCharCode(n))
})
test('DOS y Windows', () => {
  for(const [codigo,resultado] of Object.entries({'123':'{','125':'}','92':'\\','64':'@','164':'ñ','0241':'ñ','0128':'€','3':'♥','0123':'{','0255':'ÿ'}))
    assert.equal(convertir(codigo),resultado)
  for(const code of ['0','256','013','99999','1a']) assert.equal(convertir(code),undefined)
})
