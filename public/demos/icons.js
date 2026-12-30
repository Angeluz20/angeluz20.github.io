const solid = (d) => `<path d="${d}" fill="currentColor"/>`
const line = (d) => `<path d="${d}"/>`
const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`

const shapes = {
  play: solid('M7 4l13 8-13 8z'),
  pause: solid('M7 4h4v16H7zM13 4h4v16h-4z'),
  stop: solid('M6 6h12v12H6z'),
  previous: solid('M19 5v14l-10-7zM5 5h3v14H5z'),
  next: solid('M5 5v14l10-7zM16 5h3v14h-3z'),
  up: solid('M12 8l6 8H6z'),
  down: solid('M12 16l-6-8h12z'),
  left: solid('M8 12l8-6v12z'),
  right: solid('M16 12l-8 6V6z'),
  volume: line('M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11'),
  muted: line('M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6'),
  plus: line('M12 5v14M5 12h14'),
  minus: line('M5 12h14'),
  close: line('M6 6l12 12M18 6L6 18'),
  check: line('M4 13l5 5L20 7'),
  chevron: line('M9 5l7 7-7 7'),
  back: line('M20 12H4M10 6l-6 6 6 6'),
  return: line('M9 7L4 12l5 5M4 12h11a5 5 0 0 0 5-5V5'),
  home: line('M4 11l8-7 8 7M6 10v10h12V10'),
  power: line('M12 3v9M7 6a8 8 0 1 0 10 0'),
  inputs: line('M10 5h9v14h-9M3 12h12M11 8l4 4-4 4'),
  move: line('M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4'),
  settings: `${line('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2')}${dot(12, 12, 6)}${dot(12, 12, 2)}`,
  music: `${line('M9 18V5l11-2v13')}${dot(6, 18, 3)}${dot(17, 16, 3)}`,
  ball: `${dot(12, 12, 9)}${line('M12 8l4 3-1.500 4.500h-5L8 11zM12 8V3M16 11l5-1.500M14.500 15.500l3 4M9.500 15.500l-3 4M8 11L3 9.500')}`,
  contrast: `${dot(12, 12, 9)}${solid('M12 3a9 9 0 0 1 0 18z')}`,
  gamepad: line('M7 7h10a5 5 0 0 1 5 5v2a4 4 0 0 1-7 2.500H9A4 4 0 0 1 2 14v-2a5 5 0 0 1 5-5zM7 10v4M5 12h4M16 11h.01M18 13h.01'),
  image: `${line('M4 5h16v14H4zM4 17l5-5 4 4 3-3 4 4')}${dot(15, 9, 1.5)}`,
  sun: `${dot(12, 12, 4)}${line('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2')}`,
  globe: `${dot(12, 12, 9)}${line('M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18')}`,
  folder: line('M3 6h6l2 2h10v11H3z'),
  radio: `${line('M3 9h18v11H3zM6 9l11-5M14 13h4M14 16h4')}${dot(8, 14.5, 2.5)}`,
  bag: line('M5 8h14l1 12H4zM9 10V6a3 3 0 0 1 6 0v4'),
  star: solid('M12 3l2.700 5.800 6.300.700-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.700z'),
  news: line('M4 5h16v14H4zM7 9h10M7 12h10M7 15h6'),
}

export const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${shapes[name]}</svg>`

for (const el of document.querySelectorAll('[data-icon]')) el.outerHTML = icon(el.dataset.icon)
