const navLinks = [
  { label: 'Inicio',    href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Menú',      href: '#menu' },
  { label: 'Galería',   href: '#galeria' },
  { label: 'Contacto',  href: '#contacto' },
]

const hours = [
  { day: 'Lun – Jue', time: '1:00 PM – 10:00 PM' },
  { day: 'Vie – Sáb', time: '1:00 PM – 12:00 AM' },
  { day: 'Domingo',   time: '1:00 PM – 9:00 PM'  },
]

const socials = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: '#',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.91a8.16 8.16 0 004.77 1.52V7a4.85 4.85 0 01-1-.31z"/>
      </svg>
    ),
  },
]

function SocialLink({ s }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={s.href}
      aria-label={s.name}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '2.25rem', height: '2.25rem',
        border: `1px solid ${hovered ? 'rgba(244,162,97,0.6)' : 'rgba(245,240,232,0.15)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: hovered ? '#F4A261' : 'rgba(245,240,232,0.45)',
        textDecoration: 'none',
        transition: 'border-color 0.3s, color 0.3s',
      }}
    >
      {s.icon}
    </a>
  )
}

function NavItem({ link }) {
  const [hovered, setHovered] = useState(false)
  return (
    <li>
      <a
        href={link.href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          color: hovered ? '#F5F0E8' : 'rgba(245,240,232,0.4)',
          fontSize: '0.875rem', textDecoration: 'none',
          transition: 'color 0.3s',
        }}
      >
        {link.label}
      </a>
    </li>
  )
}

import { useState } from 'react'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0d0d0d', width: '100%', boxSizing: 'border-box' }}>

      {/* Top accent line */}
      <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(200,75,49,0.5), transparent)' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '5rem 1.5rem 0' }}>

        {/* Main grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '3rem',
          paddingBottom: '4rem',
          borderBottom: '1px solid rgba(245,240,232,0.08)',
        }}>

          {/* Brand */}
          <div>
            <div style={{ marginBottom: '1.25rem' }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.875rem', color: '#F5F0E8', marginBottom: '0.2rem', lineHeight: 1 }}>
                La Milpa
              </h2>
              <span style={{ color: '#F4A261', fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase' }}>
                Restaurante Mexicano Moderno
              </span>
            </div>
            <p style={{ color: 'rgba(245,240,232,0.35)', fontSize: '0.8rem', lineHeight: 1.85, maxWidth: '16rem', marginBottom: '2rem' }}>
              Raíces que saben a futuro. Una propuesta gastronómica que celebra
              la riqueza de México desde Oaxaca.
            </p>
            <div style={{ display: 'flex', gap: '0.625rem' }}>
              {socials.map(s => <SocialLink key={s.name} s={s} />)}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: '#F5F0E8', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.75rem' }}>
              Navegación
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {navLinks.map(link => <NavItem key={link.href} link={link} />)}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 style={{ color: '#F5F0E8', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.75rem' }}>
              Horarios
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {hours.map(h => (
                <div key={h.day}>
                  <p style={{ color: 'rgba(245,240,232,0.3)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    {h.day}
                  </p>
                  <p style={{ color: '#F5F0E8', fontSize: '0.85rem' }}>{h.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#F5F0E8', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.75rem' }}>
              Contacto
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { label: 'Dirección', value: 'Macedonio Alcalá 412\nOaxaca de Juárez, OAX' },
                { label: 'Teléfono',  value: '+52 (951) 123 4567' },
                { label: 'Email',     value: 'reservaciones@lamilpa.mx' },
              ].map(item => (
                <div key={item.label}>
                  <p style={{ color: 'rgba(245,240,232,0.3)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    {item.label}
                  </p>
                  <p style={{ color: '#F5F0E8', fontSize: '0.85rem', lineHeight: 1.65, whiteSpace: 'pre-line' }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '0.75rem', padding: '1.75rem 0',
        }}>
          <p style={{ color: 'rgba(245,240,232,0.2)', fontSize: '11px', letterSpacing: '0.04em' }}>
            © 2025 La Milpa · Todos los derechos reservados.
          </p>
          <p style={{ color: 'rgba(245,240,232,0.2)', fontSize: '11px', letterSpacing: '0.04em' }}>
            Hecho con pasión en{' '}
            <span style={{ color: '#C84B31' }}>Oaxaca, México</span>
          </p>
        </div>

      </div>
    </footer>
  )
}
