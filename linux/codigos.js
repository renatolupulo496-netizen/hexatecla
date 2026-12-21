'use strict'
// ASCII imprimible, símbolos gráficos de DOS y las dos páginas de códigos.
const ascii = Object.freeze(Object.fromEntries(Array.from({length:95}, (_, i) =>
  [i + 32, String.fromCharCode(i + 32)])))
const dos = '☺☻♥♦♣♠•◘○◙♂♀♪♫☼►◄↕‼¶§▬↨↑↓→←∟↔▲▼'
const altos = 'ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒ' +
  'áíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐' +
  '└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀' +
  'αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■\u00a0'
const cp437 = {...ascii, 127:'⌂'}
const windows = {...ascii}
for (let i=1; i<32; i++) cp437[i] = dos[i-1]
const decoder = new TextDecoder('windows-1252')
for (let i=128; i<=255; i++) {
  cp437[i] = altos[i-128]
  const letra = decoder.decode(Uint8Array.of(i))
  if (letra.charCodeAt(0) > 159) windows[i] = letra
}
module.exports = codigo => {
  if (!/^\d{1,4}$/.test(codigo)) return
  return (codigo.startsWith('0') ? windows : cp437)[Number(codigo)]
}
