(() => {
  const find = selector => document.querySelector(selector)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const page = new URL(location.href)
  const locale = document.documentElement.lang
  const requested = page.searchParams.get('l')
  if (['fr', 'en'].includes(requested) && requested !== locale) {
    const target = new URL(find('.lang').href)
    target.search = page.search
    target.hash = page.hash
    location.replace(target)
    return
  }

  // Keep the existing public campaign format across language changes.
  const source = (page.searchParams.get('r') || '').replace(/[^a-zA-Z0-9._-]/g, '').slice(0,40)
  const program = (page.searchParams.get('k') || 'debuter').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0,30)
  document.querySelectorAll('a.lang').forEach(link => {
    const destination = new URL(link.href)
    if (source) destination.searchParams.set('r', source)
    if (page.searchParams.has('k')) destination.searchParams.set('k', program)
    link.href = destination.href
  })
  try { localStorage.setItem('club_lang', locale) } catch { /* Private browsing can block storage. */ }

  const catalogue = find('#catalogue')
  const controls = find('.controls')
  const [prev, next] = controls.querySelectorAll('button')
  const updateControls = () => {
    const end = catalogue.scrollWidth - catalogue.clientWidth
    const position = catalogue.scrollLeft
    controls.hidden = end <= 1
    prev.disabled = position <= 1
    next.disabled = position >= end - 1
    if (end > 1) catalogue.tabIndex = 0
    else catalogue.removeAttribute('tabindex')
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button) return
    const [first, second] = catalogue.children
    const distance = second.offsetLeft - first.offsetLeft
    catalogue.scrollBy({ left: distance * Number(button.dataset.step), behavior: reduced.matches ? 'instant' : 'smooth' })
  })
  catalogue.addEventListener('scroll', updateControls, { passive: true })
  new ResizeObserver(updateControls).observe(catalogue)
  updateControls()

  const photo = find('.photo')
  const shade = find('.shade')
  const portrait = find('.portrait')
  const dock = find('.dock')
  const action = dock.querySelector('a')
  const checkout = find('#checkout')
  const pricing = find('#prix')
  const start = find('#start')
  const nativeScroll = CSS.supports('animation-timeline: scroll(root)') && CSS.supports('animation-range: 0px 10px')
  let limits, scheduled = false, previousMode, previousDim, fallbackProgress
  let selected

  function updatePlan() {
    selected = find('input[name="plan"]:checked').dataset
    const url = new URL(selected.url, location.href)
    checkout.href = url.href
    checkout.setAttribute('aria-label', checkout.textContent + ' · ' + selected.price)
    previousMode = null
    if (limits) render()
  }

  // Layout reads are limited to actual size changes, including opening an FAQ.
  function measure() {
    const y = window.scrollY
    const startBox = start.getBoundingClientRect()
    const priceBox = pricing.getBoundingClientRect()
    const buyBox = checkout.getBoundingClientRect()
    limits = {
      start: startBox.bottom + y,
      price: priceBox.top + y,
      buyTop: buyBox.top + y,
      buyEnd: buyBox.bottom + y,
      range: portrait.offsetHeight * .75
    }
    render()
  }
  function render() {
    scheduled = false
    const y = Math.max(0, window.scrollY)
    const bottom = y + window.innerHeight
    const pay = limits.price < bottom - 100
    const checkoutInView = limits.buyTop >= y && limits.buyEnd <= bottom
    const visible = y > limits.start && !checkoutInView
    const mode = visible ? (pay ? 'pay' : 'price') : 'off'
    if (mode !== previousMode) {
      dock.hidden = !visible
      action.href = pay ? checkout.href : '#prix'
      action.textContent = pay ? action.dataset.pay + ' · ' + selected.price : action.dataset.choose
      previousMode = mode
    }
    const p = reduced.matches ? 0 : Math.min(1, y / limits.range)
    const dim = p >= .85
    if (dim !== previousDim) {
      portrait.classList.toggle('dim', dim)
      previousDim = dim
    }
    if (nativeScroll) return
    if (p === fallbackProgress) return
    fallbackProgress = p
    photo.style.transform = p ? `translateY(${-24 * p}px) scale(${1 + p * .18})` : 'none'
    shade.style.opacity = String(.65 * p)
  }
  function schedule() {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(render)
  }
  find('fieldset').addEventListener('change', updatePlan)
  addEventListener('pageshow', () => { updatePlan(); measure() })
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', measure)
  reduced.addEventListener('change', schedule)
  new ResizeObserver(measure).observe(document.body)
  document.fonts.ready.then(measure)
  portrait.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible') && window.scrollY > 0) {
      window.scrollTo({top: 0, behavior: 'instant'})
    }
  })
  updatePlan()
  measure()
})()
