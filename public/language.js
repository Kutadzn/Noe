(() => {
  const key = 'ascension:language-switch'
  const root = document.documentElement
  const links = document.querySelectorAll('a.lang')
  const questions = [...document.querySelectorAll('details')]

  // Keep normal links, including opening the translation in another tab.
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const state = {
        lang: link.hreflang,
        time: Date.now(),
        fromFooter: Boolean(link.closest('footer')),
        offset: link.closest('footer') ? root.scrollHeight - scrollY - innerHeight : scrollY,
        annual: document.querySelector('.year input')?.checked,
        open: questions.map(item => item.open)
      }
      try { sessionStorage.setItem(key, JSON.stringify(state)) } catch { /* Storage is optional. */ }
    })
  }

  let state
  try {
    state = JSON.parse(sessionStorage.getItem(key))
    sessionStorage.removeItem(key)
  } catch { return }
  if (state?.lang !== root.lang || Date.now() - state.time > 15000) return

  root.classList.add('language-switch')
  if (!('onpagereveal' in window) || location.protocol === 'file:') {
    root.classList.add('language-fallback')
  }
  questions.forEach((item, index) => { item.open = Boolean(state.open[index]) })
  const annual = document.querySelector('.year input')
  if (annual && state.annual) annual.checked = true

  function restorePosition() {
    const top = state.fromFooter ? root.scrollHeight - innerHeight - state.offset : state.offset
    window.scrollTo({ top, behavior: 'instant' })
  }
  restorePosition()
  document.fonts.ready.then(restorePosition)
  addEventListener('pagehide', () => root.classList.remove('language-switch', 'language-fallback'))
})()
