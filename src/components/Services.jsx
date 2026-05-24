const services = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4C18 4 8 10 8 20C8 25.523 12.477 30 18 30C23.523 30 28 25.523 28 20C28 10 18 4 18 4Z" stroke="#F4A261" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M18 30V34" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M13 34H23" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 13V21" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 17H22" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Cena en Restaurante',
    description: 'Vive una experiencia gastronómica única en nuestro comedor. Cada plato es una celebración de los sabores de México, reimaginados con técnica contemporánea y los mejores ingredientes de temporada.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="4" y="14" width="28" height="18" rx="2" stroke="#F4A261" strokeWidth="1.5"/>
        <path d="M4 20H32" stroke="#F4A261" strokeWidth="1.5"/>
        <path d="M12 14V10C12 7.791 13.791 6 16 6H20C22.209 6 24 7.791 24 10V14" stroke="#F4A261" strokeWidth="1.5"/>
        <circle cx="18" cy="27" r="2" stroke="#F4A261" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Catering Empresarial',
    description: 'Llevamos la esencia de La Milpa a tu evento corporativo. Menús personalizados, presentación impecable y un servicio que eleva cada reunión de negocios a una experiencia memorable.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M6 28V12L18 6L30 12V28" stroke="#F4A261" strokeWidth="1.5" strokeLinejoin="round"/>
        <rect x="13" y="18" width="10" height="10" rx="1" stroke="#F4A261" strokeWidth="1.5"/>
        <path d="M6 28H30" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="18" cy="12" r="2" stroke="#F4A261" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Eventos Privados',
    description: 'Nuestro salón privado es el escenario perfecto para bodas, aniversarios y celebraciones especiales. Diseñamos cada detalle para que tu momento sea exactamente como lo imaginaste.',
  },
]

const stats = [
  { number: '6+',  label: 'Años de experiencia' },
  { number: '12',  label: 'Chefs especializados' },
  { number: '40+', label: 'Platillos de autor' },
  { number: '98%', label: 'Clientes satisfechos' },
]

export default function Services() {
  return (
    <section
      id="servicios"
      style={{ backgroundColor: '#1A1A1A', padding: '7rem 1.5rem', width: '100%', boxSizing: 'border-box' }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
            <span style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase' }}>Lo que ofrecemos</span>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', color: '#F5F0E8', marginBottom: '1.5rem' }}>
            Nuestros Servicios
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: '1rem', maxWidth: '36rem', margin: '0 auto', lineHeight: 1.8 }}>
            Desde una cena íntima hasta un gran evento, ponemos la misma pasión
            y cuidado en cada experiencia que creamos para ti.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {services.map((s) => (
            <div
              key={s.title}
              style={{
                border: '1px solid rgba(245,240,232,0.1)',
                backgroundColor: 'rgba(245,240,232,0.03)',
                padding: '2.5rem',
                display: 'flex', flexDirection: 'column', gap: '2rem',
                transition: 'border-color 0.4s, background-color 0.4s',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(244,162,97,0.4)'
                e.currentTarget.style.backgroundColor = 'rgba(245,240,232,0.06)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(245,240,232,0.1)'
                e.currentTarget.style.backgroundColor = 'rgba(245,240,232,0.03)'
              }}
            >
              {/* Icon box */}
              <div style={{ width: '3.5rem', height: '3.5rem', border: '1px solid rgba(244,162,97,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.icon}
              </div>

              {/* Text */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.5rem', color: '#F5F0E8' }}>
                  {s.title}
                </h3>
                <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.875rem', lineHeight: 1.9 }}>
                  {s.description}
                </p>
              </div>

              {/* Link */}
              <div style={{ marginTop: 'auto' }}>
                <span style={{ color: 'rgba(244,162,97,0.6)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Conocer más
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* About strip */}
        <div style={{ marginTop: '6rem', borderTop: '1px solid rgba(245,240,232,0.1)', paddingTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ height: '1px', width: '2rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
              <span style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>Nuestra historia</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F5F0E8', marginBottom: '2rem', lineHeight: 1.2 }}>
              Donde la tradición <br />
              <em>encuentra el futuro</em>
            </h2>
            <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.875rem', lineHeight: 1.9, marginBottom: '1.5rem' }}>
              La Milpa nació en 2018 de la mano de la chef Elena Vargas, quien después de
              años perfeccionando técnicas en París y Ciudad de México, decidió regresar
              a sus raíces oaxaqueñas para crear algo completamente nuevo.
            </p>
            <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.875rem', lineHeight: 1.9 }}>
              Cada receta es un diálogo entre la sabiduría ancestral y la creatividad
              contemporánea. Usamos maíz criollo, chiles de productores locales y
              técnicas milenarias para construir sabores que nunca olvidarás.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{ border: '1px solid rgba(245,240,232,0.1)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.5rem', color: '#F4A261' }}>{stat.number}</span>
                <span style={{ color: 'rgba(245,240,232,0.4)', fontSize: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
