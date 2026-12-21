const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const convertir = require('./convertir')
test('registro, selección, cancelación y cambio de documento', async () => {
  let ejecutar, entrada
  const cambios = []
  const editor = { document:{version:1}, selections:[1,2], edit: fn => {
    fn({replace:(rango, texto) => cambios.push([rango, texto])})
    return true
  }}
  const vscode = {
    commands:{registerCommand:(id, fn) => {
      assert.equal(id, 'hexatecla.insertar')
      ejecutar = fn
    }},
    window:{activeTextEditor:editor, showInputBox: opciones => {
      assert.ok(opciones.validateInput('D800'))
      assert.equal(opciones.validateInput('00F1'), undefined)
      return entrada
    }, showWarningMessage:() => {}}
  }
  const extension = {}
  vm.runInNewContext(fs.readFileSync('extension.js','utf8'), {
    exports:extension, require:id => id === 'vscode' ? vscode : convertir
  })
  extension.activate({subscriptions:[]})
  await ejecutar()
  assert.equal(cambios.length,0)
  entrada = '00F1'
  await ejecutar()
  assert.deepEqual(cambios, [[1,'ñ'],[2,'ñ']])
  const pendiente = ejecutar()
  editor.document.version++
  await pendiente
  assert.equal(cambios.length,2)
})
