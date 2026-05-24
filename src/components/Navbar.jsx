import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Inicio',    href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Menú',      href: '#menu' },
  { label: 'Galería',   href: '#galeria' },
  { label: 'Contacto',  href: '#contacto' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-dark/95 backdrop-blur-sm border-b border-cream/10 py-4' : 'py-7'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ position: 'relative' }}>

        {/* Logo */}
        <a href="#inicio" className="flex flex-col leading-none group">
          <span className="font-heading text-2xl text-cream tracking-wide group-hover:text-accent transition-colors duration-300">
            La Milpa
          </span>
          <span className="text-accent/70 text-[9px] tracking-[0.35em] uppercase mt-0.5">
            Restaurante
          </span>
        </a>

        {/* Desktop links — absolutely centered */}
        <ul
          className="hidden md:flex items-center gap-9"
          style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
        >
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[11px] tracking-widest uppercase transition-colors duration-300"
                style={{ color: 'rgba(245,240,232,0.85)' }}
                onMouseEnter={e => e.target.style.color = '#F5F0E8'}
                onMouseLeave={e => e.target.style.color = 'rgba(245,240,232,0.85)'}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Abrir menú"
        >
          <span className={`block w-6 h-0.5 bg-cream transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-cream transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="bg-dark border-t border-cream/10 px-8 py-10 flex flex-col gap-7">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-cream/60 hover:text-cream text-base tracking-widest uppercase transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
