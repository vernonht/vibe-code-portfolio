import { useEffect, useRef, useState } from 'react'
import { PALETTES, PALETTE_LABELS, type Palette } from '../hooks/usePalette'

type HeaderProps = {
  palette: Palette
  onPaletteChange: (palette: Palette) => void
}

type PalettePickerProps = {
  palette: Palette
  onChange: (palette: Palette) => void
}

function PalettePicker({ palette, onChange }: PalettePickerProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const selectPalette = (id: Palette) => {
    onChange(id)
    setOpen(false)
  }

  return (
    <div className="palette-picker" ref={rootRef}>
      <button
        type="button"
        className="theme-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-label={`Change color palette (current: ${PALETTE_LABELS[palette]})`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <i className="fas fa-palette" aria-hidden="true" />
      </button>
      {open && (
        <ul className="palette-picker__menu" role="listbox" aria-label="Color palette">
          {PALETTES.map((id) => (
            <li key={id}>
              <button
                type="button"
                role="option"
                aria-selected={id === palette}
                className={`palette-picker__option${id === palette ? ' is-active' : ''}`}
                onClick={() => selectPalette(id)}
              >
                <span className={`palette-swatch palette-swatch--${id}`} aria-hidden="true" />
                {PALETTE_LABELS[id]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Header({ palette, onPaletteChange }: HeaderProps) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container">
        <a href="#" className="logo">
          Jian Hao
        </a>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <PalettePicker palette={palette} onChange={onPaletteChange} />
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
          </button>
        </nav>
        <div className="header-mobile-controls">
          <PalettePicker palette={palette} onChange={onPaletteChange} />
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
          </button>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav">
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
      )}
    </header>
  )
}

export default Header
