
import { useState, useEffect } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    const sections = document.querySelectorAll(
      '#home, #about, #menu, #contact'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-30% 0px -60% 0px',
      }
    )

    sections.forEach((section) => {
      observer.observe(section)
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        AARSA<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {['home', 'about', 'menu', 'contact'].map((section) => (
          <a
            key={section}
            href={`#${section}`}
            onClick={closeMenu}
            className={activeSection === section ? 'active-link' : ''}
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </a>
        ))}
      </div>

      <a href="#contact" className="reserve-btn">
        Reserve a Table
      </a>
    </nav>
  )
}

export default Navbar
