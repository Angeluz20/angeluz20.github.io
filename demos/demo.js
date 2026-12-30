export function setupLanguage(strings, onChange) {
  const key = 'portfolio-lang'
  let lang = new URLSearchParams(location.search).get('lang')
  try { lang = lang || localStorage.getItem(key) } catch { lang = lang || null }
  if (lang !== 'pt' && lang !== 'en') lang = navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
  const toggle = document.querySelector('#lang')
  const t = (name) => strings[lang][name]
  const apply = () => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t)
    toggle.textContent = lang === 'pt' ? 'EN' : 'PT'
    onChange()
  }
  toggle.addEventListener('click', () => {
    lang = lang === 'pt' ? 'en' : 'pt'
    try { localStorage.setItem(key, lang) } catch {}
    apply()
  })
  return { t, apply, locale: () => (lang === 'pt' ? 'pt-BR' : 'en-US') }
}
