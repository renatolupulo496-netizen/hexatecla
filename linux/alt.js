'use strict'
const {execFileSync} = require('node:child_process')
const convertir = require('./codigos')
if (!process.env.DISPLAY || process.env.XDG_SESSION_TYPE === 'wayland' || process.env.WAYLAND_DISPLAY) {
  console.error('Hexatecla Alt requiere una sesión X11.')
  process.exit(1)
}
const mapa = opcion => execFileSync('xmodmap',[opcion],{encoding:'utf8'})
const mods = mapa('-pm')
function mascara(tecla) {
  const linea = mods.split('\n').find(l => l.includes(tecla))
  const n = /^mod([1-5])\s/.exec(linea)?.[1]
  if (!n) throw Error('Falta el modificador '+tecla)
  return 1 << (Number(n)+2)
}
const alt = mascara('Alt_L'), num = mascara('Num_Lock')
const teclas = new Map()
for (const linea of mapa('-pke').split('\n')) {
  const m = /^keycode\s+(\d+)\s+=.*\bKP_(\d)\b/.exec(linea)
  if (m) teclas.set(Number(m[1]),m[2])
}
if (teclas.size < 10) throw Error('No se encontraron las diez teclas numéricas.')
require('x11').createClient((error, display) => {
  if (error) throw error
  const x = display.client, root = display.screen[0].root
  let activo = false, encendido = false, espera, codigo = '', destino
  function registrar(modo) {
    if (activo === modo) return
    activo = modo
    for (const tecla of teclas.keys()) for (const caps of [0,2]) {
      const mod = num | alt | caps
      if (modo) x.GrabKey(root,0,mod,tecla,1,1)
      else x.UngrabKey(root,tecla,mod)
    }
  }
  x.on('error', e => {
    console.error('No se pudieron reservar los atajos de Hexatecla. ¿Ya está activo?',e.message)
    process.exit(1)
  })
  x.on('event', e => {
    if (!activo || e.name !== 'KeyPress' || !teclas.has(e.keycode) ||
        (e.buttons & 253) !== (alt | num)) return
    if (!codigo) {
      const sesion = destino = {}
      x.GetInputFocus((err,res) => { if (!err) sesion.id = res.focus })
    }
    if (codigo.length < 5) codigo += teclas.get(e.keycode)
  })
  function comprobar() {
    x.QueryPointer(root,(err, estado) => {
      if (err) throw err
      const ahora = Boolean(estado.keyMask & num)
      if (encendido !== ahora) {
        encendido = ahora
        clearTimeout(espera)
        codigo = ''
        if (!ahora) registrar(false)
        else espera = setTimeout(() => { if (encendido) registrar(true) },1000)
      }
      if (codigo && !(estado.keyMask & alt)) {
        const letra = convertir(codigo), ventana = destino
        codigo = ''
        if (letra) x.GetInputFocus((fallo, actual) => {
          if (fallo || !activo || actual.focus !== ventana.id) return
          try { execFileSync('xdotool',['type','--delay','40','--',letra]) }
          catch { console.error('No se pudo insertar el carácter.') }
        })
      }
      setTimeout(comprobar,codigo ? 10 : 40)
    })
  }
  comprobar()
})
