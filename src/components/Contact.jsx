import { useState } from 'react'

const inputBase = {
  width: '100%',
  backgroundColor: 'rgba(245,240,232,0.04)',
  border: '1px solid rgba(245,240,232,0.12)',
  color: '#F5F0E8',
  padding: '0.875rem 1rem',
  fontSize: '0.875rem',
  outline: 'none',
  fontFamily: "'Inter', system-ui, sans-serif",
  transition: 'border-color 0.3s',
  boxSizing: 'border-box',
}

const labelStyle = {
  display: 'block',
  color: 'rgba(245,240,232,0.45)',
  fontSize: '10px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  marginBottom: '0.5rem',
}

function Field({ label, required, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <label style={labelStyle}>
        {label}
        {required && <span style={{ color: '#C84B31', marginLeft: '0.2rem' }}>*</span>}
      </label>
      {children}
      {error && (
        <span style={{ color: '#C84B31', fontSize: '11px', marginTop: '0.35rem', letterSpacing: '0.03em' }}>
          {error}
        </span>
      )}
    </div>
  )
}

const infoItems = [
  {
    label: 'Dirección',
    value: 'Macedonio Alcalá 412, Col. Centro\nOaxaca de Juárez, OAX 68000',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    ),
  },
  {
    label: 'Horarios',
    value: 'Lun – Jue: 1:00 PM – 10:00 PM\nVie – Sáb: 1:00 PM – 12:00 AM\nDomingo: 1:00 PM – 9:00 PM',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    label: 'Teléfono',
    value: '+52 (951) 123 4567',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'reservaciones@lamilpa.mx',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
]

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', fecha: '', personas: '', mensaje: '' })
  const [errors, setErrors] = useState({})
  const [focused, setFocused] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es requerido'
    if (!form.email.trim()) e.email = 'El correo es requerido'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Formato de correo inválido'
    if (!form.fecha) e.fecha = 'Selecciona una fecha'
    if (!form.personas) e.personas = 'Indica el número de personas'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  const fieldStyle = (field) => ({
    ...inputBase,
    borderColor: errors[field]
      ? '#C84B31'
      : focused === field
      ? 'rgba(244,162,97,0.55)'
      : 'rgba(245,240,232,0.12)',
  })

  if (submitted) {
    return (
      <section id="contacto" style={{ backgroundColor: '#111', padding: '9rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '34rem', margin: '0 auto' }}>
          <div style={{
            width: '4.5rem', height: '4.5rem',
            border: '1px solid #2D6A4F', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 2.5rem',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M5 12L10 17L19 8" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.75rem', color: '#F5F0E8', marginBottom: '1.25rem' }}>
            ¡Reserva recibida!
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '2.5rem' }}>
            Gracias, <strong style={{ color: '#F5F0E8' }}>{form.nombre}</strong>. Confirmamos tu mesa para el{' '}
            <strong style={{ color: '#F4A261' }}>{form.fecha}</strong> para {form.personas} {form.personas === '1' ? 'persona' : 'personas'}.
            Te escribiremos a <strong style={{ color: '#F5F0E8' }}>{form.email}</strong> en menos de 24 horas.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ nombre: '', email: '', telefono: '', fecha: '', personas: '', mensaje: '' }); setErrors({}) }}
            style={{ background: 'none', border: '1px solid rgba(245,240,232,0.2)', color: 'rgba(245,240,232,0.5)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.8rem 2rem', cursor: 'pointer', fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            Nueva reservación
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" style={{ backgroundColor: '#111', padding: '7rem 1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        #contacto input::placeholder, #contacto textarea::placeholder { color: rgba(245,240,232,0.22); }
        #contacto select option { background-color: #1A1A1A; color: #F5F0E8; }
        #contacto input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.6); cursor: pointer; }
      `}</style>

      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
            <span style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase' }}>Reservaciones</span>
            <span style={{ height: '1px', width: '2.5rem', backgroundColor: 'rgba(244,162,97,0.5)', display: 'block' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', color: '#F5F0E8', marginBottom: '1rem' }}>
            Reserva tu Mesa
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: '0.9rem', maxWidth: '32rem', margin: '0 auto', lineHeight: 1.8 }}>
            Asegura tu lugar y permítenos preparar una velada inolvidable
            para ti y tus acompañantes.
          </p>
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'start' }}>

          {/* Left — Info */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.875rem', color: '#F5F0E8', marginBottom: '2.5rem' }}>
              Visítanos
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
              {infoItems.map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '1.25rem' }}>
                  <div style={{ flexShrink: 0, width: '2.5rem', height: '2.5rem', border: '1px solid rgba(244,162,97,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F4A261' }}>
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ color: 'rgba(245,240,232,0.35)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                      {item.label}
                    </p>
                    <p style={{ color: '#F5F0E8', fontSize: '0.875rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div style={{ borderLeft: '2px solid #C84B31', paddingLeft: '1.5rem' }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '1.05rem', color: 'rgba(245,240,232,0.55)', lineHeight: 1.8 }}>
                "Una mesa en La Milpa no es solo una cena —
                es una experiencia que comienza desde el momento en que reservas."
              </p>
              <p style={{ color: '#F4A261', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '0.875rem' }}>
                — Chef Elena Vargas
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <Field label="Nombre completo" required error={errors.nombre}>
                <input
                  type="text"
                  value={form.nombre}
                  onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                  onFocus={() => { setFocused('nombre'); setErrors(er => ({ ...er, nombre: '' })) }}
                  onBlur={() => setFocused(null)}
                  placeholder="Elena Vargas"
                  style={fieldStyle('nombre')}
                />
              </Field>

              <Field label="Correo electrónico" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  onFocus={() => { setFocused('email'); setErrors(er => ({ ...er, email: '' })) }}
                  onBlur={() => setFocused(null)}
                  placeholder="correo@ejemplo.com"
                  style={fieldStyle('email')}
                />
              </Field>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <Field label="Teléfono" error={errors.telefono}>
                <input
                  type="tel"
                  value={form.telefono}
                  onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                  onFocus={() => setFocused('telefono')}
                  onBlur={() => setFocused(null)}
                  placeholder="+52 (951) 000 0000"
                  style={fieldStyle('telefono')}
                />
              </Field>

              <Field label="Personas" required error={errors.personas}>
                <select
                  value={form.personas}
                  onChange={e => { setForm(f => ({ ...f, personas: e.target.value })); setErrors(er => ({ ...er, personas: '' })) }}
                  onFocus={() => setFocused('personas')}
                  onBlur={() => setFocused(null)}
                  style={{ ...fieldStyle('personas'), appearance: 'none', cursor: 'pointer' }}
                >
                  <option value="" disabled>Seleccionar</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                  ))}
                  <option value="9+">9+ personas</option>
                </select>
              </Field>
            </div>

            <Field label="Fecha de reservación" required error={errors.fecha}>
              <input
                type="date"
                value={form.fecha}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => { setForm(f => ({ ...f, fecha: e.target.value })); setErrors(er => ({ ...er, fecha: '' })) }}
                onFocus={() => setFocused('fecha')}
                onBlur={() => setFocused(null)}
                style={{ ...fieldStyle('fecha'), colorScheme: 'dark' }}
              />
            </Field>

            <Field label="Ocasión especial / Mensaje">
              <textarea
                value={form.mensaje}
                onChange={e => setForm(f => ({ ...f, mensaje: e.target.value }))}
                onFocus={() => setFocused('mensaje')}
                onBlur={() => setFocused(null)}
                placeholder="Cumpleaños, aniversario, alergias alimentarias o peticiones especiales..."
                rows={4}
                style={{ ...fieldStyle('mensaje'), resize: 'vertical', minHeight: '110px' }}
              />
            </Field>

            <button
              type="submit"
              style={{
                backgroundColor: '#C84B31', color: '#F5F0E8', border: 'none',
                padding: '1.1rem', fontSize: '11px', letterSpacing: '0.2em',
                textTransform: 'uppercase', cursor: 'pointer',
                fontFamily: "'Inter', system-ui, sans-serif",
                transition: 'background-color 0.3s', marginTop: '0.25rem',
              }}
              onMouseEnter={e => e.target.style.backgroundColor = '#a83a24'}
              onMouseLeave={e => e.target.style.backgroundColor = '#C84B31'}
            >
              Confirmar Reservación
            </button>

            <p style={{ color: 'rgba(245,240,232,0.25)', fontSize: '10px', textAlign: 'center', letterSpacing: '0.05em' }}>
              Confirmación por correo en menos de 24 horas · Cancelación gratuita con 48 hrs de anticipación
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
