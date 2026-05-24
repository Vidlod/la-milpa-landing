import { useState } from 'react'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
    label: 'Salón principal',
    span: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80',
    label: 'Presentación del chef',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80',
    label: 'Ambiente nocturno',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80',
    label: 'Mesa de temporada',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=900&q=80',
    label: 'Tacos de autor',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80',
    label: 'Cocina abierta',
    span: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=900&q=80',
    label: 'Guacamole de molcajete',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900&q=80',
    label: 'Cócteles de la casa',
    span: 'normal',
  },
]

function GalleryItem({ img, onClick }) {
  const [hovered, setHovered] = useState(false)

  const heightMap = { tall: '420px', normal: '280px', wide: '280px' }

  return (
    <div
      onClick={() => onClick(img)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        gridColumn: img.span === 'wide' ? 'span 2' : 'span 1',
        gridRow: img.span === 'tall' ? 'span 2' : 'span 1',
        height: heightMap[img.span],
        backgroundColor: '#0d0d0d',
      }}
    >
      {/* Image */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${img.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(17,17,17,0.9) 0%, rgba(17,17,17,0.1) 60%)',
          opacity: hovered ? 1 : 0.5,
          transition: 'opacity 0.5s',
        }}
      />

      {/* Top-right zoom icon on hover */}
      <div
        style={{
          position: 'absolute', top: '1rem', right: '1rem',
          width: '2rem', height: '2rem',
          border: '1px solid rgba(245,240,232,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'scale(1)' : 'scale(0.7)',
          transition: 'opacity 0.35s, transform 0.35s',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 2H6M2 2V6M2 2L6 6" stroke="#F5F0E8" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M12 12H8M12 12V8M12 12L8 8" stroke="#F5F0E8" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Label */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '1.25rem',
          transform: hovered ? 'translateY(0)' : 'translateY(6px)',
          opacity: hovered ? 1 : 0,
          transition: 'transform 0.4s, opacity 0.4s',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            color: '#F5F0E8',
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            borderLeft: '2px solid #C84B31',
            paddingLeft: '0.75rem',
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          {img.label}
        </span>
      </div>
    </div>
  )
}

function Lightbox({ img, onClose }) {
  if (!img) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        backgroundColor: 'rgba(17,17,17,0.95)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '2rem',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ position: 'relative', maxWidth: '900px', width: '100%' }}
      >
        <img
          src={img.src.replace('w=900', 'w=1600')}
          alt={img.label}
          style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block' }}
        />
        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              color: '#F5F0E8',
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '1.1rem',
              borderLeft: '2px solid #C84B31',
              paddingLeft: '0.75rem',
            }}
          >
            {img.label}
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: '1px solid rgba(245,240,232,0.3)',
              color: 'rgba(245,240,232,0.6)', cursor: 'pointer',
              fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase',
              padding: '0.4rem 1rem',
            }}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [lightboxImg, setLightboxImg] = useState(null)

  return (
    <section
      id="galeria"
      style={{ backgroundColor: '#1A1A1A', padding: '7rem 1.5rem', width: '100%', boxSizing: 'border-box' }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
            <span style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase' }}>Momentos</span>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
              color: '#F5F0E8',
              marginBottom: '1rem',
            }}
          >
            Nuestra Galería
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: '0.9rem', maxWidth: '32rem', margin: '0 auto', lineHeight: 1.8 }}>
            Cada visita es única. Aquí capturamos la esencia de La Milpa:
            el ambiente, los platillos y los momentos que nos hacen vibrar.
          </p>
        </div>

        {/* Masonry-style grid */}
        <style>{`
          #galeria-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; grid-auto-rows: 280px; }
          @media (max-width: 768px) {
            #galeria-grid { grid-template-columns: repeat(2, 1fr); }
            #galeria-grid > * { grid-column: span 1 !important; height: 200px !important; }
          }
          @media (max-width: 480px) {
            #galeria-grid { grid-template-columns: 1fr; }
          }
        `}</style>
        <div id="galeria-grid">
          {images.map((img) => (
            <GalleryItem key={img.label} img={img} onClick={setLightboxImg} />
          ))}
        </div>

      </div>

      <Lightbox img={lightboxImg} onClose={() => setLightboxImg(null)} />
    </section>
  )
}
