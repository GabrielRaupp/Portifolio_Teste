;(function applySavedTheme() {
  const saved = localStorage.getItem("theme")
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches

  if (saved === "light" || (!saved && prefersLight)) {
    document.documentElement.classList.add("light")
  }
})()

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement
  const switchButton = document.querySelector("#switch")
  const avatar = document.querySelector("#avatar")
  const themeColor = document.querySelector('meta[name="theme-color"]')

  function syncTheme() {
    const isLight = html.classList.contains("light")

    avatar.src = isLight ? "./assets/avatar2.jpeg" : "./assets/avatar.jpeg"
    themeColor.content = isLight ? "#fbf9fd" : "#16121d"
    switchButton.setAttribute("aria-pressed", String(isLight))
  }

  switchButton.addEventListener("click", () => {
    html.classList.toggle("light")
    localStorage.setItem(
      "theme",
      html.classList.contains("light") ? "light" : "dark"
    )
    syncTheme()
  })

  syncTheme()

  document.querySelector("#year").textContent = new Date().getFullYear()

  const navLinks = [...document.querySelectorAll(".nav a")]
  const sections = navLinks.map((link) => document.querySelector(link.hash))

  function highlightCurrentSection() {
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4

    let current = sections[0]

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
        current = section
      }
    })

    if (atBottom) current = sections[sections.length - 1]

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${current.id}`)
    })
  }

  window.addEventListener("scroll", highlightCurrentSection, { passive: true })
  highlightCurrentSection()
})
