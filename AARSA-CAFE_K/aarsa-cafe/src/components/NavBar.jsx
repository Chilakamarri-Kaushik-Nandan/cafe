
import { useState } from 'react'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">

      {/* LOGO */}

      <a href="#home" className="logo" onClick={closeMenu}>
        AARSA<span>.</span>
      </a>

      {/* HAMBURGER BUTTON */}

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* NAVIGATION LINKS */}

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#menu" onClick={closeMenu}>Menu</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

      </div>

      {/* RESERVATION BUTTON */}

      <a href="#contact" className="reserve-btn">
        Reserve a Table
      </a>

    </nav>
  )
}

export default Navbar
