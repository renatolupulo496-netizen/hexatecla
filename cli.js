#!/usr/bin/node
'use strict'
const convertir = require('./convertir')
const argumentos = process.argv.slice(2)
if (argumentos.length === 0 || argumentos[0] === '--help') {
  console.log('Uso: hexatecla 00F1 U+271D 0x1F600   |   hexatecla -i (Intro para salir)')
} else if (argumentos[0] === '-i') {
  const lector = require('node:readline').createInterface({input: process.stdin, output: process.stdout})
  lector.setPrompt('Hexadecimal > ')
  if (process.stdin.isTTY) lector.prompt()
  lector.on('line', linea => {
    if (!linea.trim()) return lector.close()
    try { console.log(convertir(linea)) } catch (error) { console.error(error.message) }
    if (process.stdin.isTTY) lector.prompt()
  })
} else {
  try { console.log(convertir(argumentos.join(' '))) }
  catch (error) { console.error(error.message); process.exitCode = 1 }
}
