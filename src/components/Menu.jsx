import { useState } from 'react'

const categories = ['Todos', 'Entradas', 'Platos Fuertes', 'Postres']

const dishes = [
  {
    category: 'Entradas',
    name: 'Guacamole de Molcajete',
    description: 'Aguacate hass, jitomate, cebolla morada, cilantro y chile serrano. Preparado en molcajete al momento.',
    price: '$145',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=700&q=80',
  },
  {
    category: 'Entradas',
    name: 'Ceviche de Camarón',
    description: 'Camarón fresco marinado en limón, tomate, cebolla morada, chile y cilantro. Servido con tostadas.',
    price: '$185',
    image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=700&q=80',
  },
  {
    category: 'Entradas',
    name: 'Sopa de Lima',
    description: 'Caldo de pollo con lima yucateca, tiras de tortilla crujiente, pollo deshebrado y queso fresco.',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80',
  },
  {
    category: 'Platos Fuertes',
    name: 'Mole Negro de Oaxaca',
    description: 'Muslo de pato confitado sobre mole negro con 32 ingredientes, arroz rojo y frijoles negros de olla.',
    price: '$320',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=700&q=80',
  },
  {
    category: 'Platos Fuertes',
    name: 'Tacos de Cochinita Pibil',
    description: 'Cerdo marinado en achiote y naranja agria, cocido en hoja de plátano. Cebolla morada encurtida y habanero.',
    price: '$195',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=700&q=80',
  },
  {
    category: 'Platos Fuertes',
    name: 'Filete en Chile Ancho',
    description: 'Filete de res a las brasas, salsa de chile ancho ahumado, puré de camote morado y verduras de temporada.',
    price: '$385',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=700&q=80',
  },
  {
    category: 'Postres',
    name: 'Volcán de Cajeta',
    description: 'Pastel tibio de chocolate amargo con centro de cajeta de Celaya, helado de vainilla de Papantla.',
    price: '$125',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700&q=80',
  },
  {
    category: 'Postres',
    name: 'Helado de Tequila',
    description: 'Helado artesanal de tequila blanco Patrón con sal de gusano, limón confitado y chile piquín.',
    price: '$110',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80',
  },
  {
    category: 'Postres',
    name: 'Buñuelos de Viento',
    description: 'Buñuelos crujientes bañados en piloncillo, canela, anís y miel de agave azul. Receta familiar de Oaxaca.',
    price: '$95',
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=700&q=80',
  },
]

function DishCard({ dish }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        backgroundColor: '#111',
      }}
    >
      {/* Image */}
      <div
        style={{
          height: '260px',
          backgroundImage: `url(${dish.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />

      {/* Overlay on hover */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(26,26,26,0.98) 0%, rgba(26,26,26,0.4) 60%, transparent 100%)',
          opacity: hovered ? 1 : 0.7,
          transition: 'opacity 0.4s',
        }}
      />

      {/* Category badge */}
      <div
        style={{
          position: 'absolute', top: '1.25rem', left: '1.25rem',
          backgroundColor: 'rgba(200,75,49,0.9)',
          color: '#F5F0E8',
          fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase',
          padding: '0.3rem 0.75rem',
        }}
      >
        {dish.category}
      </div>

      {/* Price — always visible, dark pill background for contrast */}
      <div
        style={{
          position: 'absolute', top: '1.25rem', right: '1.25rem',
          color: '#F4A261',
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '1.1rem',
          backgroundColor: 'rgba(17,17,17,0.82)',
          backdropFilter: 'blur(6px)',
          padding: '0.3rem 0.8rem',
          border: '1px solid rgba(244,162,97,0.3)',
        }}
      >
        {dish.price}
      </div>

      {/* Text content */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '1.5rem',
        }}
      >
        <h3
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: '1.25rem',
            color: '#F5F0E8',
            marginBottom: '0.5rem',
            lineHeight: 1.3,
          }}
        >
          {dish.name}
        </h3>
        <p
          style={{
            color: 'rgba(245,240,232,0.55)',
            fontSize: '0.8rem',
            lineHeight: 1.7,
            maxHeight: hovered ? '5rem' : '0',
            overflow: 'hidden',
            opacity: hovered ? 1 : 0,
            transition: 'max-height 0.4s ease, opacity 0.4s ease',
          }}
        >
          {dish.description}
        </p>
      </div>
    </div>
  )
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filtered = activeCategory === 'Todos'
    ? dishes
    : dishes.filter(d => d.category === activeCategory)

  return (
    <section
      id="menu"
      style={{ backgroundColor: '#111111', padding: '7rem 1.5rem', width: '100%', boxSizing: 'border-box' }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
            <span style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase' }}>Carta del chef</span>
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
            Menú Destacado
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: '0.9rem', maxWidth: '32rem', margin: '0 auto', lineHeight: 1.8 }}>
            Cada platillo es una historia. Ingredientes de temporada seleccionados
            de productores locales, técnica de autor.
          </p>
        </div>

        {/* Category tabs */}
        <div
          style={{
            display: 'flex', justifyContent: 'center',
            gap: '0',
            marginBottom: '3.5rem',
            borderBottom: '1px solid rgba(245,240,232,0.1)',
          }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '0.875rem 1.75rem',
                color: activeCategory === cat ? '#F5F0E8' : 'rgba(245,240,232,0.4)',
                fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                borderBottom: activeCategory === cat ? '2px solid #C84B31' : '2px solid transparent',
                marginBottom: '-1px',
                transition: 'color 0.3s, border-color 0.3s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dishes grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filtered.map(dish => (
            <DishCard key={dish.name} dish={dish} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <p style={{ color: 'rgba(245,240,232,0.4)', fontSize: '0.8rem', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>
            Menú completo disponible en el restaurante · Precios en pesos mexicanos
          </p>
          <a
            href="#contacto"
            style={{
              display: 'inline-block',
              border: '1px solid rgba(200,75,49,0.6)',
              color: '#C84B31',
              fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
              padding: '0.875rem 2.5rem',
              textDecoration: 'none',
              transition: 'background-color 0.3s, color 0.3s',
            }}
            onMouseEnter={e => { e.target.style.backgroundColor = '#C84B31'; e.target.style.color = '#F5F0E8' }}
            onMouseLeave={e => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#C84B31' }}
          >
            Reservar para cenar
          </a>
        </div>
      </div>
    </section>
  )
}
