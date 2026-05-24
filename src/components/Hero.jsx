export default function Hero() {
  return (
    <section
      id="inicio"
      style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
    >
      {/* Background image — Ken Burns zoom */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1920&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          animation: 'kenBurns 22s ease-in-out infinite alternate',
        }}
      />

      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #1A1A1A 0%, rgba(26,26,26,0.55) 50%, rgba(26,26,26,0.25) 100%)' }} />

      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(to right, transparent, rgba(244,162,97,0.4), transparent)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 1.5rem', maxWidth: '56rem', margin: '0 auto' }}>

        {/* Label */}
        <div
          className="flex items-center justify-center gap-5 mb-8"
          style={{ animation: 'fadeUp 0.9s ease forwards', opacity: 0 }}
        >
          <span style={{ height: '1px', width: '3.5rem', backgroundColor: 'rgba(244,162,97,0.7)', display: 'block' }} />
          <span style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase' }}>
            Restaurante Mexicano Moderno
          </span>
          <span style={{ height: '1px', width: '3.5rem', backgroundColor: 'rgba(244,162,97,0.7)', display: 'block' }} />
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(5rem, 12vw, 10rem)',
            color: '#F5F0E8', lineHeight: 1, letterSpacing: '-0.02em',
            marginBottom: '1.25rem',
            animation: 'fadeUp 0.9s 0.18s ease forwards', opacity: 0,
          }}
        >
          La Milpa
        </h1>

        {/* Slogan */}
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: 'italic', fontSize: '1.375rem',
            color: 'rgba(245,240,232,0.6)',
            marginBottom: '8rem',
            letterSpacing: '0.02em',
            animation: 'fadeUp 0.9s 0.36s ease forwards', opacity: 0,
          }}
        >
          Raíces que saben a futuro
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'fadeUp 0.9s 0.54s ease forwards', opacity: 0 }}
        >
          <a
            href="#contacto"
            style={{
              backgroundColor: '#C84B31', color: '#F5F0E8',
              fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
              padding: '1rem 3rem', textDecoration: 'none', display: 'inline-block',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={e => e.target.style.backgroundColor = '#a83a24'}
            onMouseLeave={e => e.target.style.backgroundColor = '#C84B31'}
          >
            Reservar Mesa
          </a>
          <a
            href="#menu"
            style={{
              border: '1px solid rgba(245,240,232,0.4)', color: '#F5F0E8',
              fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
              padding: '1rem 3rem', textDecoration: 'none', display: 'inline-block',
              transition: 'border-color 0.3s',
            }}
            onMouseEnter={e => e.target.style.borderColor = 'rgba(245,240,232,0.8)'}
            onMouseLeave={e => e.target.style.borderColor = 'rgba(245,240,232,0.4)'}
          >
            Ver Menú
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute', bottom: '2.5rem',
          left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          animation: 'fadeIn 1s 1.1s ease forwards', opacity: 0,
        }}
      >
        <span style={{ color: 'rgba(245,240,232,0.35)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>
          Descubrir
        </span>
        <div style={{ animation: 'bounceScroll 1.8s ease-in-out infinite' }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 6.5L9 12L14 6.5" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}
