import { setupLanguage } from '../demo.js'
import { icon } from '../icons.js?v=5'

const strings = {
  pt: {
    benchTitle: 'Comparação com o launcher do Google TV', benchIntro: 'Medido em 29/12/2026 numa TCL 40S5K com 1 GB de RAM. Em todos os gráficos, menor é melhor.',
    googleName: 'Launcher do Google TV', benchTable: 'Ver em tabela e como foi medido', metric: 'Métrica',
    startup: 'Abertura a frio', memory: 'Memória (PSS)', frame: 'Tempo de quadro (mediana)', jank: 'Quadros atrasados',
    benchMemory: 'Menos memória no Monolith não significa memória livre na TV: o launcher do Google continua rodando em segundo plano.',
    benchJank: 'Onde o Monolith perde: tem proporcionalmente mais quadros atrasados, apesar de o tempo mediano por quadro ser menor.',
    remote: 'Controle remoto', power: 'Ligar ou desligar', upKey: 'Para cima', downKey: 'Para baixo', leftKey: 'Para a esquerda', rightKey: 'Para a direita', mute: 'Silenciar', muted: 'Sem som', volumeUp: 'Aumentar o volume', volumeDown: 'Diminuir o volume',
    back: 'Voltar ao portfólio', code: 'Ver código', backKey: 'Voltar', move: 'Mover', home: 'Início',
    intro: 'Demonstração web do launcher para Android TV. Os apps são fictícios e a interface é recriada no navegador.',
    help: 'Teclado: setas para navegar, Enter para OK (segure para mover um card) e Esc para voltar. O controle ao lado, o mouse e o toque também funcionam.',
    settings: 'Configurações', grid: 'Tamanho da grade', large: 'Grande', compact: 'Compacto', style: 'Estilo dos cards', icon: 'Ícone', banner: 'Banner',
    names: 'Nomes dos apps', shown: 'Visíveis', hidden: 'Ocultos', theme: 'Fundo', oled: 'Preto OLED', graphite: 'Cinza Grafite', blue: 'Azul Noturno',
    onScreen: 'Apps na tela', inputs: 'Entradas', connected: 'Conectada', standby: 'Em espera', none: 'Sem sinal', antenna: 'TV aberta',
    moveHint: 'Mova com as setas. OK para concluir.', opened: 'Na TV, este passo abriria', empty: 'Nenhum app na tela.',
  },
  en: {
    benchTitle: 'Compared with the Google TV launcher', benchIntro: 'Measured on December 29, 2026 on a TCL 40S5K with 1 GB of RAM. Lower is better in every chart.',
    googleName: 'Google TV launcher', benchTable: 'Show as a table and how it was measured', metric: 'Metric',
    startup: 'Cold start', memory: 'Memory (PSS)', frame: 'Frame time (median)', jank: 'Janky frames',
    benchMemory: 'Less memory in Monolith does not mean free memory on the TV: the Google launcher keeps running in the background.',
    benchJank: 'Where Monolith loses: a larger share of its frames are late, even though its median frame time is lower.',
    remote: 'Remote control', power: 'Power', upKey: 'Up', downKey: 'Down', leftKey: 'Left', rightKey: 'Right', mute: 'Mute', muted: 'Muted', volumeUp: 'Volume up', volumeDown: 'Volume down',
    back: 'Back to portfolio', code: 'View code', backKey: 'Back', move: 'Move', home: 'Home',
    intro: 'Web demo of the Android TV launcher. The apps are fictional and the interface is recreated in the browser.',
    help: 'Keyboard: arrows to move, Enter for OK (hold to move a card) and Esc to go back. The remote, mouse and touch work too.',
    settings: 'Settings', grid: 'Grid size', large: 'Large', compact: 'Compact', style: 'Card style', icon: 'Icon', banner: 'Banner',
    names: 'App names', shown: 'Shown', hidden: 'Hidden', theme: 'Background', oled: 'OLED black', graphite: 'Graphite', blue: 'Night blue',
    onScreen: 'Apps on screen', inputs: 'Inputs', connected: 'Connected', standby: 'Standby', none: 'No signal', antenna: 'Broadcast TV',
    moveHint: 'Move with the arrows. OK to finish.', opened: 'On the TV this would open', empty: 'No apps on screen.',
  },
}

const catalog = [
  ['Cine+', 'play', '#1c4fd8', '#0b1f66'], ['Tocaí', 'music', '#ff3b5c', '#8f0f2c'], ['Arena', 'ball', '#0f9d58', '#064d2b'], ['Lumen', 'contrast', '#f4f4f5', '#c9c9d1'],
  ['Jogos', 'gamepad', '#7b3ff2', '#361480'], ['Fotos', 'image', '#ff8a1f', '#a84700'], ['Clima', 'sun', '#19b5d8', '#0a5f78'], ['Web', 'globe', '#4c6ef5', '#1f2f87'],
  ['Pastas', 'folder', '#d9a441', '#7a5410'], ['Rádio', 'radio', '#e8590c', '#6e2500'], ['Loja', 'bag', '#20c997', '#0b5e46'], ['Ajustes', 'settings', '#5c5f66', '#2c2e33'],
  ['Kids', 'star', '#f06595', '#8a1f4b'], ['Notícias', 'news', '#c92a2a', '#5f0f0f'],
].map(([name, glyph, from, to]) => ({ name, glyph, from, to }))

const state = {
  size: 'large', style: 'banner', names: 'shown', theme: 'oled',
  order: catalog.map((app) => app.name), chosen: new Set(catalog.slice(0, 12).map((app) => app.name)),
  focus: { zone: 'grid', index: 0 }, on: true, volume: 30, muted: false, panel: null, panelIndex: 0, moving: false,
}

const $ = (id) => document.getElementById(id)
const app = (name) => catalog.find((item) => item.name === name)
const visible = () => state.order.filter((name) => state.chosen.has(name))
const columns = () => (state.size === 'large' ? 4 : 6)
let toastTimer
let hintText = ''

const bench = [
  { name: 'startup', ours: 0.77, google: 0.89, digits: 2, unit: 's' },
  { name: 'memory', ours: 45, google: 111, digits: 0, unit: 'MB' },
  { name: 'frame', ours: 25.5, google: 30, digits: 1, unit: 'ms' },
  { name: 'jank', ours: 30, google: 21, digits: 0, unit: '%' },
]
const method = {
  pt: 'Mediana de 10 aberturas a frio, média de 2 leituras de memória e mediana de 6 rodadas de navegação por setas (gfxinfo). Os dois launchers receberam a mesma sequência de teclas; o do Google desenha cerca do dobro de quadros nesse percurso.',
  en: 'Median of 10 cold starts, average of 2 memory readings and median of 6 arrow-key navigation runs (gfxinfo). Both launchers got the same key sequence; the Google one draws about twice as many frames along it.',
}

function renderBench() {
  const format = (value, m) => `${value.toLocaleString(language.locale(), { minimumFractionDigits: m.digits, maximumFractionDigits: m.digits })}${m.unit === '%' ? '' : ' '}${m.unit}`
  $('charts').innerHTML = bench.map((m) => {
    const max = Math.max(m.ours, m.google)
    const bar = (kind, label) => `<div class="meter" title="${label}: ${format(m[kind], m)}"><div class="track"><i class="${kind}" style="width:${(m[kind] / max) * 100}%"></i></div><b>${format(m[kind], m)}</b><span class="sr">${label}</span></div>`
    return `<figure><figcaption>${t(m.name)}</figcaption>${bar('ours', 'Monolith TV')}${bar('google', t('googleName'))}</figure>`
  }).join('')
  const lang = document.documentElement.lang === 'en' ? 'en' : 'pt'
  $('table').innerHTML = `<caption>${method[lang]}</caption><tr><th>${t('metric')}</th><th>Monolith TV</th><th>${t('googleName')}</th></tr>${bench.map((m) => `<tr><th>${t(m.name)}</th><td>${format(m.ours, m)}</td><td>${format(m.google, m)}</td></tr>`).join('')}`
}

const language = setupLanguage(strings, () => {
  renderBench()
  render()
})
const t = language.t

function toast(text) {
  hintText = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { hintText = ''; renderHint() }, 2500)
  renderHint()
}

function renderHint() {
  $('hint').textContent = state.moving ? t('moveHint') : hintText || (visible().length ? '' : t('empty'))
}

function panelItems() {
  if (state.panel === 'inputs') {
    return [
      ['HDMI 1', 'connected'], ['HDMI 2', 'standby'], ['AV', 'none'], [t('antenna'), 'connected'],
    ].map(([label, status]) => ({ label, detail: t(status), run: () => toast(`${t('opened')}: ${label}`) }))
  }
  const choice = (group, key, value, label) => ({ group, label: t(label), on: state[key] === value, run: () => { state[key] = value } })
  return [
    choice('grid', 'size', 'large', 'large'), choice('grid', 'size', 'compact', 'compact'),
    choice('style', 'style', 'icon', 'icon'), choice('style', 'style', 'banner', 'banner'),
    choice('names', 'names', 'shown', 'shown'), choice('names', 'names', 'hidden', 'hidden'),
    choice('theme', 'theme', 'oled', 'oled'), choice('theme', 'theme', 'graphite', 'graphite'), choice('theme', 'theme', 'blue', 'blue'),
    ...catalog.map(({ name }) => ({
      group: 'onScreen', label: name, on: state.chosen.has(name),
      run: () => { if (state.chosen.has(name)) state.chosen.delete(name); else if (state.chosen.size < 12) state.chosen.add(name) },
    })),
  ]
}

function renderGrid() {
  const names = visible()
  if (state.focus.index >= names.length) state.focus.index = Math.max(0, names.length - 1)
  const grid = $('grid')
  grid.className = `grid ${state.size === 'compact' ? 'compact' : ''}`
  grid.replaceChildren(...names.map((name, index) => {
    const { glyph, from, to } = app(name)
    const item = document.createElement('button')
    const focused = !state.panel && state.focus.zone === 'grid' && state.focus.index === index
    item.type = 'button'
    item.className = `app${focused ? ' focus' : ''}${focused && state.moving ? ' moving' : ''}`
    item.dataset.index = index
    item.setAttribute('aria-label', name)
    const card = document.createElement('span')
    const ink = from === '#f4f4f5' ? '#111' : '#fff'
    card.className = `card ${state.style}`
    card.style.background = `linear-gradient(135deg, ${from}, ${to})`
    card.style.color = ink
    const inner = document.createElement('span')
    inner.innerHTML = state.style === 'banner' ? `${icon(glyph)} ${name}` : icon(glyph)
    if (state.style === 'icon') inner.style.background = 'rgba(0,0,0,.28)'
    card.append(inner)
    item.append(card)
    if (state.names === 'shown') item.append(name)
    return item
  }))
  const current = names[state.focus.index]
  $('glow').style.setProperty('--tint', current ? app(current).from : '#445')
}

function renderPanel() {
  const panel = $('panel')
  panel.hidden = !state.panel
  if (!state.panel) return
  const title = document.createElement('h2')
  title.textContent = t(state.panel)
  const nodes = [title]
  let group
  panelItems().forEach((item, index) => {
    if (item.group && item.group !== group) {
      group = item.group
      const heading = document.createElement('h3')
      heading.textContent = item.group === 'onScreen' ? `${t('onScreen')} (${state.chosen.size}/12)` : t(group)
      nodes.push(heading)
    }
    const field = document.createElement('button')
    field.type = 'button'
    field.className = `field${item.on ? ' on' : ''}${index === state.panelIndex ? ' focus' : ''}`
    field.dataset.panel = index
    field.append(item.label)
    const detail = document.createElement('small')
    if (item.detail) detail.textContent = item.detail
    else if (item.on) detail.innerHTML = icon('check')
    field.append(detail)
    nodes.push(field)
  })
  panel.replaceChildren(...nodes)
  const focused = panel.querySelector('.focus')
  if (focused) panel.scrollTop = focused.offsetTop - panel.clientHeight / 2
}

function renderRemote() {
  for (const el of document.querySelectorAll('[data-label]')) {
    el.setAttribute('aria-label', t(el.dataset.label))
    el.title = t(el.dataset.label)
  }
  $('off').hidden = state.on
}

let osdTimer
function volume(delta) {
  if (delta) {
    state.volume = Math.min(100, Math.max(0, state.volume + delta))
    state.muted = false
  } else state.muted = !state.muted
  $('osd').innerHTML = `${icon(state.muted ? 'muted' : 'volume')} ${state.muted ? t('muted') : `${state.volume}%`}`
  $('osd').hidden = false
  clearTimeout(osdTimer)
  osdTimer = setTimeout(() => ($('osd').hidden = true), 1500)
}

function blink() {
  $('led').classList.add('blink')
  setTimeout(() => $('led').classList.remove('blink'), 120)
}

function render() {
  renderRemote()
  $('tv').dataset.theme = state.theme
  renderGrid()
  renderPanel()
  renderHint()
  for (const [index, id] of ['openInputs', 'openSettings'].entries()) {
    $(id).classList.toggle('focus', !state.panel && state.focus.zone === 'top' && state.focus.index === index)
  }
  $('openInputs').setAttribute('aria-label', t('inputs'))
  $('openSettings').setAttribute('aria-label', t('settings'))
  tick()
}

function tick() {
  const now = new Date()
  const date = now.toLocaleDateString(language.locale(), { weekday: 'short', day: 'numeric', month: 'short' })
  const time = now.toLocaleTimeString(language.locale(), { hour: '2-digit', minute: '2-digit' })
  $('clock').textContent = `${date}  ${time}`
}

function openPanel(name) {
  state.panel = name
  state.panelIndex = 0
  state.moving = false
}

function move(dx, dy) {
  if (state.panel) {
    const count = panelItems().length
    state.panelIndex = Math.min(count - 1, Math.max(0, state.panelIndex + dx + dy))
    return
  }
  const names = visible()
  const { focus } = state
  if (focus.zone === 'top') {
    if (dy > 0 && names.length) Object.assign(focus, { zone: 'grid', index: 0 })
    else focus.index = Math.min(1, Math.max(0, focus.index + dx))
    return
  }
  const next = focus.index + dx + dy * columns()
  if (dy < 0 && next < 0 && !state.moving) return Object.assign(focus, { zone: 'top', index: 1 })
  if (next < 0 || next >= names.length) return
  if (state.moving) {
    const a = state.order.indexOf(names[focus.index])
    const b = state.order.indexOf(names[next])
    ;[state.order[a], state.order[b]] = [state.order[b], state.order[a]]
  }
  focus.index = next
}

function select() {
  if (state.panel) return panelItems()[state.panelIndex].run()
  if (state.moving) return (state.moving = false)
  if (state.focus.zone === 'top') return openPanel(state.focus.index === 0 ? 'inputs' : 'settings')
  const name = visible()[state.focus.index]
  if (name) toast(`${t('opened')}: ${name}`)
}

function startMove() {
  if (!state.panel && state.focus.zone === 'grid' && visible().length) state.moving = !state.moving
}

function press(key) {
  blink()
  if (key === 'Power') state.on = !state.on
  if (!state.on || key === 'Power') return render()
  if (key === 'VolumeUp') volume(5)
  else if (key === 'VolumeDown') volume(-5)
  else if (key === 'Mute') volume(0)
  else if (key === 'Inputs' || key === 'Settings') {
    const panel = key.toLowerCase()
    if (state.panel === panel) state.panel = null
    else openPanel(panel)
  } else if (key === 'ArrowLeft') state.panel ? null : move(-1, 0)
  else if (key === 'ArrowRight') state.panel ? null : move(1, 0)
  else if (key === 'ArrowUp') move(0, -1)
  else if (key === 'ArrowDown') move(0, 1)
  else if (key === 'Enter') select()
  else if (key === 'Move') startMove()
  else if (key === 'Escape') state.panel ? (state.panel = null) : (state.moving = false)
  else if (key === 'Home') { state.panel = null; state.moving = false; Object.assign(state.focus, { zone: 'grid', index: 0 }) }
  render()
}

let holdTimer
let held = false
addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', 'Escape'].includes(event.key)) return
  if (event.key === 'Enter' && event.target.closest('a, .bar, .remote')) return
  event.preventDefault()
  if (event.key !== 'Enter') return press(event.key)
  if (event.repeat) return
  held = false
  holdTimer = setTimeout(() => { held = true; press('Move') }, 500)
})
addEventListener('keyup', (event) => {
  if (event.key !== 'Enter' || !holdTimer) return
  clearTimeout(holdTimer)
  holdTimer = undefined
  if (!held) press('Enter')
})

document.querySelector('.remote').addEventListener('click', (event) => {
  const key = event.target.closest('button')?.dataset.key
  if (key) press(key)
})
$('tv').addEventListener('click', (event) => {
  const target = event.target.closest('button')
  if (!target) return
  if (target.dataset.panel !== undefined) {
    state.panelIndex = Number(target.dataset.panel)
    select()
  } else if (target.dataset.index !== undefined) {
    const index = Number(target.dataset.index)
    if (state.moving) {
      const names = visible()
      const a = state.order.indexOf(names[state.focus.index])
      const b = state.order.indexOf(names[index])
      ;[state.order[a], state.order[b]] = [state.order[b], state.order[a]]
      state.moving = false
    }
    const same = state.focus.zone === 'grid' && state.focus.index === index
    Object.assign(state.focus, { zone: 'grid', index })
    state.panel = null
    if (same) select()
  } else if (target.id === 'openInputs') openPanel('inputs')
  else if (target.id === 'openSettings') openPanel('settings')
  render()
})

setInterval(tick, 10000)
language.apply()
