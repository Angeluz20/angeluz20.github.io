import { setupLanguage } from '../demo.js'
import { icon } from '../icons.js?v=5'

const strings = {
  pt: {
    disconnect: 'Desconectar', stop: 'Parar', previous: 'Anterior', next: 'Próximo', playPause: 'Reproduzir ou pausar', mute: 'Silenciar',
    back: 'Voltar ao portfólio', code: 'Ver código',
    intro: 'Demonstração web do app que envia vídeos do celular para a Android TV. Os vídeos são animações geradas aqui mesmo; nada sai do seu navegador.',
    help: 'Toque em “Escanear QR Code” ou escolha a TV e digite o PIN. Depois, toque em um vídeo. No app real, o celular e a TV precisam estar na mesma rede.',
    tagline: 'Seus vídeos na tela grande', scan: 'Escanear QR Code', found: 'TVs encontradas', tvName: 'TV da sala', pinTitle: 'Digite o PIN mostrado na TV',
    connect: 'Conectar', wrongPin: 'PIN incorreto. Confira o número na TV.', connectedTo: 'Conectado a', tap: 'Toque em um vídeo para reproduzir na TV.',
    onTv: 'Na TV agora', video: 'Vídeo', of: 'de', bigTitle: 'Seus vídeos, na tela grande.', step1: '1  Abra o Mostra no celular.',
    step2: '2  Toque em “Escanear QR Code”.', step3: '3  Ou escolha a TV e digite o PIN.', paired: 'Celular conectado', choose: 'Escolha um vídeo no celular.', muted: 'Sem som',
  },
  en: {
    disconnect: 'Disconnect', stop: 'Stop', previous: 'Previous', next: 'Next', playPause: 'Play or pause', mute: 'Mute',
    back: 'Back to portfolio', code: 'View code',
    intro: 'Web demo of the app that sends videos from a phone to Android TV. The videos are animations generated right here; nothing leaves your browser.',
    help: 'Tap “Scan QR code”, or pick the TV and type the PIN. Then tap a video. In the real app, phone and TV must be on the same network.',
    tagline: 'Your videos on the big screen', scan: 'Scan QR code', found: 'TVs found', tvName: 'Living room TV', pinTitle: 'Enter the PIN shown on the TV',
    connect: 'Connect', wrongPin: 'Wrong PIN. Check the number on the TV.', connectedTo: 'Connected to', tap: 'Tap a video to play it on the TV.',
    onTv: 'On the TV now', video: 'Video', of: 'of', bigTitle: 'Your videos, on the big screen.', step1: '1  Open Mostra on your phone.',
    step2: '2  Tap “Scan QR code”.', step3: '3  Or pick the TV and enter the PIN.', paired: 'Phone connected', choose: 'Choose a video on your phone.', muted: 'Muted',
  },
}

const DURATION = 8
const scenes = [
  ['#202c5c', '#f08c64', '#ffd68c', ['#78466e', '#482e56', '#221a38']],
  ['#60aadc', '#d6ecf0', '#fff4c8', ['#6ea082', '#3e7660', '#1e4a42']],
  ['#0e122c', '#3c508c', '#e8ecfa', ['#283a68', '#182446', '#0a1024']],
  ['#fabe6e', '#fae8c8', '#fffae6', ['#ce7a4a', '#964e38', '#5a2e28']],
]
const ridges = [[0, -20, 25, -5, -35, 10, 0, -25, 15], [10, -15, -30, 5, 20, -10, -20, 15, 0], [-10, 15, 0, -30, 10, 20, -5, -20, 10]]

const $ = (id) => document.getElementById(id)
const state = { connected: false, current: null, time: 0, playing: false, volume: 30, muted: false }
const code = String(Math.floor(Math.random() * 1e6)).padStart(6, '0')

function draw(canvas, scene, progress) {
  const [top, bottom, sun, hills] = scenes[scene]
  const g = canvas.getContext('2d')
  const { width: w, height: h } = canvas
  const sky = g.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, top)
  sky.addColorStop(1, bottom)
  g.fillStyle = sky
  g.fillRect(0, 0, w, h)
  g.fillStyle = sun
  g.beginPath()
  g.arc(w * (0.18 + 0.64 * progress), h * (0.46 - 0.26 * Math.sin(Math.PI * progress)), h * 0.1, 0, Math.PI * 2)
  g.fill()
  hills.forEach((color, layer) => {
    const shift = progress * w * 0.05 * (layer + 1)
    g.fillStyle = color
    g.beginPath()
    g.moveTo(0, h)
    ridges[layer].concat(ridges[layer]).forEach((y, i) => g.lineTo(i * (w / 7) - shift, h * (0.62 + layer * 0.13) + (y * h) / 300))
    g.lineTo(w, h)
    g.fill()
  })
}

function drawCode() {
  const g = $('qr').getContext('2d')
  let seed = Number(code) + 7
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  g.fillStyle = '#111113'
  for (let x = 0; x < 21; x++) for (let y = 0; y < 21; y++) if (random() > 0.52) g.fillRect(x, y, 1, 1)
  for (const [x, y] of [[0, 0], [14, 0], [0, 14]]) {
    g.clearRect(x - 1, y - 1, 9, 9)
    g.fillRect(x, y, 7, 7)
    g.clearRect(x + 1, y + 1, 5, 5)
    g.fillRect(x + 2, y + 2, 3, 3)
  }
}

const language = setupLanguage(strings, () => render())
const t = language.t
const clock = (seconds) => `0:${String(Math.floor(seconds)).padStart(2, '0')}`
let osdTimer

function osd(name, text) {
  $('osd').innerHTML = `${icon(name)} ${text}`
  $('osd').hidden = false
  clearTimeout(osdTimer)
  osdTimer = setTimeout(() => ($('osd').hidden = true), 1200)
}

function progress() {
  if (state.current === null) return
  draw($('video'), state.current, state.time / DURATION)
  $('seek').value = state.time
  $('elapsed').textContent = clock(state.time)
}

function render() {
  const playing = state.current !== null
  $('connect').hidden = state.connected
  $('gallery').hidden = !state.connected
  $('waiting').hidden = state.connected
  $('idle').hidden = !state.connected || playing
  $('video').hidden = !playing
  $('now').hidden = !playing
  $('title').textContent = playing ? `${t('video')} ${state.current + 1} ${t('of')} ${scenes.length}` : ''
  $('toggle').innerHTML = icon(state.playing ? 'pause' : 'play')
  $('mute').innerHTML = icon(state.muted ? 'muted' : 'volume')
  for (const [id, label] of [['disconnect', 'disconnect'], ['stop', 'stop'], ['prev', 'previous'], ['next', 'next'], ['toggle', 'playPause'], ['mute', 'mute']]) $(id).setAttribute('aria-label', t(label))
  for (const [index, tile] of [...$('tiles').children].entries()) {
    tile.setAttribute('aria-current', String(index === state.current))
    tile.setAttribute('aria-label', `${t('video')} ${index + 1}`)
  }
  progress()
}

function play(index) {
  Object.assign(state, { current: (index + scenes.length) % scenes.length, time: 0, playing: true })
  render()
}

function connect() {
  state.connected = true
  $('pinForm').hidden = true
  $('pin').value = ''
  render()
}

scenes.forEach((_, index) => {
  const tile = document.createElement('button')
  const canvas = document.createElement('canvas')
  tile.type = 'button'
  canvas.width = 160
  canvas.height = 100
  draw(canvas, index, 0.5)
  tile.append(canvas)
  tile.addEventListener('click', () => play(index))
  $('tiles').append(tile)
})

$('scan').addEventListener('click', connect)
$('pickTv').addEventListener('click', () => { $('pinForm').hidden = false; $('pin').focus() })
$('pinForm').addEventListener('submit', (event) => {
  event.preventDefault()
  const ok = $('pin').value === code
  $('pinError').hidden = ok
  if (ok) connect()
})
$('disconnect').addEventListener('click', () => { Object.assign(state, { connected: false, current: null, playing: false }); render() })
$('stop').addEventListener('click', () => { Object.assign(state, { current: null, playing: false }); render() })
$('prev').addEventListener('click', () => play(state.current - 1))
$('next').addEventListener('click', () => play(state.current + 1))
$('toggle').addEventListener('click', () => { state.playing = !state.playing; render() })
$('seek').addEventListener('input', (event) => { state.time = Number(event.target.value); progress() })
$('volume').addEventListener('input', (event) => {
  state.volume = Number(event.target.value)
  state.muted = false
  osd('volume', `${state.volume}%`)
  render()
})
$('mute').addEventListener('click', () => {
  state.muted = !state.muted
  osd(state.muted ? 'muted' : 'volume', state.muted ? t('muted') : `${state.volume}%`)
  render()
})

let last = performance.now()
function frame(now) {
  const delta = Math.min(0.1, (now - last) / 1000)
  last = now
  if (state.playing) {
    state.time += delta
    if (state.time >= DURATION) Object.assign(state, { time: DURATION, playing: false })
    progress()
    if (!state.playing) render()
  }
  requestAnimationFrame(frame)
}

$('code').textContent = code
drawCode()
language.apply()
requestAnimationFrame(frame)
