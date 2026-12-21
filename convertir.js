'use strict'
// Cada IIFE devuelve una función que conserva sus propias reglas.
const pasos = [
  (() => {
    const formato = /^(?:U\+|0x)?([a-f0-9]{1,6})$/i
    return texto => {
      const partes = formato.exec(texto)
      if (!partes) throw new Error('Usa de uno a seis dígitos hexadecimales por carácter.')
      return Number.parseInt(partes[1], 16)
    }
  })(),
  (() => {
    const maximo = 0x10ffff
    return punto => {
      if (punto > maximo || (punto >= 0xd800 && punto <= 0xdfff))
        throw new Error('El código no representa un valor escalar Unicode.')
      return String.fromCodePoint(punto)
    }
  })()
]
module.exports = entrada => entrada.trim().split(/\s+/)
  .map(token => pasos.reduce((valor, paso) => paso(valor), token)).join('')
