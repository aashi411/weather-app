"use client"

export default function ThemeToggle() {

  function toggle() {
    const html = document.documentElement

    if (html.classList.contains("dark")) {
      html.classList.remove("dark")
      localStorage.setItem("theme", "light")
    } else {
      html.classList.add("dark")
      localStorage.setItem("theme", "dark")
    }
  }

  return (
    <button 
      onClick={toggle} 
      className="btn rounded-full px-5 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-semibold whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-black/30 transition-all"
      aria-label="Toggle theme"
    >
      Dark / Light
    </button>
  )
}
