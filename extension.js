'use strict'
const vscode = require('vscode')
const convertir = require('./convertir')
exports.activate = contexto => {
  contexto.subscriptions.push(vscode.commands.registerCommand('hexatecla.insertar', async () => {
    const editor = vscode.window.activeTextEditor
    if (!editor) return vscode.window.showWarningMessage('Abre primero un editor de texto.')
    const version = editor.document.version
    const destinos = editor.selections
    const entrada = await vscode.window.showInputBox({
      title: 'Hexatecla',
      prompt: 'Escribe códigos hexadecimales separados por espacios y pulsa Intro.',
      placeHolder: '00F1 o U+271D 0020 1F600',
      validateInput: texto => {
        try { convertir(texto) } catch (error) { return error.message }
      }
    })
    if (entrada === undefined) return
    if (vscode.window.activeTextEditor !== editor || editor.document.version !== version)
      return vscode.window.showWarningMessage('Cambió el documento. Vuelve a ejecutar Hexatecla.')
    const texto = convertir(entrada)
    const hecho = await editor.edit(cambio => destinos.forEach(rango => cambio.replace(rango, texto)))
    if (!hecho) vscode.window.showErrorMessage('No se pudo modificar el documento.')
  }))
}
