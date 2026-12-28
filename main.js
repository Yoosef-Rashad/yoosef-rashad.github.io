'use strict'

const header = document.querySelector('.site-header')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const root = document.documentElement

function animationsEnabled() {
  return root.classList.contains('motion-on') || (!motion.matches && !root.classList.contains('still'))
}

function setupMotionControl() {
  const button = header.querySelector('.motion-control')
  function label() {
    button.title = animationsEnabled() ? 'Pause animations' : 'Play animations'
    button.setAttribute('aria-label', button.title)
  }
  label()
  motion.addEventListener('change', label)
  button.addEventListener('click', () => {
    const paused = animationsEnabled()
    root.classList.toggle('still', paused)
    root.classList.toggle('motion-on', !paused)
    label()
    try {
      localStorage.setItem('motion', paused ? 'off' : 'on')
    } catch {
      // A session-only preference still works in private browsing.
    }
  })
}

function setupTheme() {
  const button = document.querySelector('.theme')
  function updateTheme() {
    const light = root.classList.contains('light')
    button.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme')
    document.querySelector('meta[name="theme-color"]').content = light ? '#f7f9ff' : '#06080d'
  }
  updateTheme()
  function toggle() {
    const light = root.classList.toggle('light')
    updateTheme()
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark')
    } catch {
      // The theme still works for this visit when storage is disabled.
    }
  }
  button.addEventListener('click', () => {
    if (!document.startViewTransition || !animationsEnabled()) return toggle()
    const rect = button.getBoundingClientRect()
    root.style.setProperty('--origin', (rect.left + rect.width / 2) + 'px ' + (rect.top + rect.height / 2) + 'px')
    document.startViewTransition(toggle)
  })
}

function setupNavigation() {
  const button = header.querySelector('.menu')
  const menu = document.querySelector('#navigation')
  const links = [...menu.querySelectorAll('a')]
  const contact = header.querySelector('.actions a')
  const sections = links.map(link => document.querySelector(link.hash))
  const progress = header.querySelector('.progress')
  const mobile = matchMedia('(max-width: 760px)')

  function setOpen(open) {
    menu.classList.toggle('open', open)
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
    if (open) links[0].focus({ preventScroll: true })
  }
  button.addEventListener('click', () => setOpen(!menu.classList.contains('open')))
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false)
      button.focus()
    }
  })
  document.addEventListener('click', event => {
    if (!button.contains(event.target) && menu.classList.contains('open')) setOpen(false)
  })
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target) && menu.classList.contains('open')) setOpen(false)
  })
  mobile.addEventListener('change', () => setOpen(false))

  let current = -1
  let scheduled = false
  function updateCurrent() {
    scheduled = false
    const edge = header.offsetHeight + innerHeight * .23
    const range = root.scrollHeight - innerHeight
    const atBottom = scrollY >= range - 2
    const index = atBottom ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= edge)
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / Math.max(1, range))) + ')'
    if (index === current) return
    current = index
    for (const link of [...links, contact]) {
      if (link.hash === links[index]?.hash) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }
  function requestUpdate() {
    if (!scheduled) requestAnimationFrame(updateCurrent)
    scheduled = true
  }
  addEventListener('scroll', requestUpdate, { passive: true })
  new ResizeObserver(requestUpdate).observe(document.body)
  requestUpdate()
}

function setupScene() {
  const layers = document.querySelectorAll('.layer')
  function dismiss(except) {
    for (const layer of layers) {
      if (layer !== except) layer.open = false
    }
  }
  document.addEventListener('click', event => dismiss(event.target.closest('.layer')))
  document.addEventListener('focusin', event => dismiss(event.target.closest('.layer')))
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss()
  })
}

function setupToolkit() {
  const tablist = document.querySelector('.technologies')
  const tabs = [...tablist.children]
  tablist.setAttribute('role', 'tablist')
  tablist.setAttribute('aria-label', 'Technologies')
  function select(index) {
    tabs.forEach((tab, i) => {
      const active = index === i
      tab.tabIndex = active ? 0 : -1
      tab.setAttribute('aria-selected', String(active))
      document.querySelector(tab.hash).hidden = !active
    })
  }
  tabs.forEach((tab, i) => {
    const panel = document.querySelector(tab.hash)
    tab.id = 'tab-' + panel.id
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-controls', panel.id)
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', tab.id)
    panel.tabIndex = 0
    tab.addEventListener('click', event => {
      event.preventDefault()
      select(i)
    })
    tab.addEventListener('keydown', event => {
      const target = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1, ' ': i
      }[event.key]
      if (typeof target !== 'number') return
      event.preventDefault()
      select(target)
      tabs[target].focus()
    })
  })
  select(Math.max(0, tabs.findIndex(tab => tab.hash === location.hash)))
}

function setupProjects() {
  const dialog = document.querySelector('.case')
  if (!dialog.showModal) return
  const projects = [...document.querySelectorAll('.project')]
  const close = dialog.querySelector('.close')
  const next = dialog.querySelector('.next')
  const share = dialog.querySelector('.share')
  const content = dialog.querySelector('.case-body')
  const links = projects.map(project => project.querySelector('.read'))
  let current
  let opener
  let reset
  function resetShare() {
    clearTimeout(reset)
    share.querySelector('span').textContent = 'Copy link'
  }
  function show(index) {
    const project = projects[index]
    if (!dialog.open) opener = links[index]
    current = index
    resetShare()
    dialog.className = 'case ' + project.id
    dialog.querySelector('.index').textContent = 'Case study / 0' + (index + 1)
    dialog.querySelector('h3').textContent = project.querySelector('h3').textContent
    const study = project.querySelector('.study').cloneNode(true)
    study.removeAttribute('id')
    study.hidden = false
    content.replaceChildren(project.querySelector('.tags').cloneNode(true), study)
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    close.focus({ preventScroll: true })
  }
  projects.forEach((project, index) => {
    const trigger = links[index]
    trigger.setAttribute('aria-haspopup', 'dialog')
    project.querySelector('.study').hidden = true
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      history.pushState({ fromPortfolio: true }, '', trigger.hash)
      show(index)
    })
  })
  next.addEventListener('click', () => {
    const index = (current + 1) % projects.length
    history.replaceState(history.state, '', links[index].hash)
    show(index)
  })
  if (navigator.clipboard?.writeText) {
    share.hidden = false
    share.addEventListener('click', async () => {
      resetShare()
      try {
        await navigator.clipboard.writeText(location.href)
        share.querySelector('span').textContent = 'Link copied'
      } catch {
        share.querySelector('span').textContent = 'Use address bar'
      }
      reset = setTimeout(resetShare, 2800)
    })
  }
  // A direct link has no previous portfolio entry to return to.
  function syncLocation() {
    const index = links.findIndex(link => link.hash === location.hash)
    if (index < 0) {
      if (dialog.open) dialog.close()
      // A fragment navigation can move focus again after the native dialog closes.
      opener?.focus({ preventScroll: true })
      opener = null
      return
    }
    projects[index].scrollIntoView({ block: 'center', behavior: 'instant' })
    links[index].focus({ preventScroll: true })
    show(index)
  }
  addEventListener('hashchange', syncLocation)
  dialog.addEventListener('close', () => {
    if (dialog.open || location.hash !== links[current].hash) return
    if (history.state?.fromPortfolio) {
      history.back()
    } else {
      history.replaceState(null, '', '#' + projects[current].id)
      opener = null
    }
  })
  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  })
  syncLocation()
}

function setupContact() {
  const button = document.querySelector('.copy')
  const message = document.querySelector('.email [role=status]')
  const address = document.querySelector('.email a').textContent.trim()
  let reset
  if (!navigator.clipboard?.writeText) return
  button.hidden = false
  button.addEventListener('click', async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(address)
      button.classList.add('copied')
      message.textContent = 'Email copied'
    } catch {
      message.textContent = 'Copy manually: ' + address
    }
    reset = setTimeout(() => {
      button.classList.remove('copied')
      message.textContent = ''
    }, 2800)
  })
}

function setupClock() {
  const clock = document.querySelector('#clock')
  const zone = { timeZone: 'Africa/Cairo' }
  const format = new Intl.DateTimeFormat('en-US', { ...zone, hour: '2-digit', minute: '2-digit', hour12: true })
  const year = new Intl.DateTimeFormat('en', { ...zone, year: 'numeric' })
  function refresh() {
    const now = new Date()
    clock.dateTime = now.toISOString()
    clock.textContent = format.format(now)
    document.querySelector('#year').textContent = year.format(now)
    setTimeout(refresh, 60000 - now.getTime() % 60000)
  }
  refresh()
}

function setupReveals() {
  // Set delays once. IntersectionObserver only switches the visible groups on and off.
  const groups = '#navigation, .cta, .bio, .disciplines, .technologies, .overview, .tags, .flow, .principle-list, .contact .frame'
  document.querySelectorAll(groups).forEach(group => {
    Array.from(group.children).forEach((child, i) => child.style.setProperty('--order', i))
  })
  const targets = document.querySelectorAll('.hero, .heading, .bio, .disciplines, .technologies, .project, .principle-list, .contact, footer')
  if (!('IntersectionObserver' in window)) {
    targets.forEach(node => node.classList.add('in-view'))
    return
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting)
  })
  targets.forEach(node => observer.observe(node))
}

function setupDepth() {
  // Only move the artwork. Text, callouts and interactive hit areas stay in place.
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  document.querySelectorAll('.scene, .project').forEach(container => {
    const target = container.querySelector('.art') || container
    let frame
    container.addEventListener('pointermove', event => {
      if (!fine.matches || !animationsEnabled() || event.pointerType === 'touch') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - .5
        const y = (event.clientY - rect.top) / rect.height - .5
        target.style.setProperty('--dx', (x * 22).toFixed(1) + 'px')
        target.style.setProperty('--dy', (y * 18).toFixed(1) + 'px')
      })
    })
    container.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame)
      target.style.removeProperty('--dx')
      target.style.removeProperty('--dy')
    })
  })
}

setupMotionControl()
setupTheme()
setupNavigation()
setupScene()
setupToolkit()
setupReveals()
setupProjects()
setupContact()
setupClock()
setupDepth()
