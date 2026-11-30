'use client'

function Logo({ size = 42, color1 = '#185FA5', color2 = '#0F6E56' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 120 Q40 40 100 30 Q160 40 160 120" fill="none" stroke="url(#lg)" strokeWidth="10" strokeLinecap="round"/>
      <circle cx="100" cy="70" r="18" fill={color1}/>
      <path d="M100 88 Q78 120 82 148 Q90 152 100 146 Q110 152 118 148 Q122 120 100 88Z" fill={color1}/>
      <circle cx="55" cy="95" r="14" fill={color2}/>
      <path d="M55 109 Q38 140 42 162 Q48 165 55 160 Q62 165 68 162 Q72 140 55 109Z" fill={color2}/>
      <circle cx="145" cy="95" r="14" fill={color2}/>
      <path d="M145 109 Q128 140 132 162 Q138 165 145 160 Q152 165 158 162 Q162 140 145 109Z" fill={color2}/>
      <path d="M68 100 Q82 112 88 108" fill="none" stroke={color1} strokeWidth="5" strokeLinecap="round"/>
      <path d="M132 100 Q118 112 112 108" fill="none" stroke={color1} strokeWidth="5" strokeLinecap="round"/>
      <defs>
        <linearGradient id="lg" x1="40" y1="30" x2="160" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor={color1}/>
          <stop offset="1" stopColor={color2}/>
        </linearGradient>
      </defs>
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4"/>
    </svg>
  )
}

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-inner">
          <a href="#" className="nav-logo">
            <Logo />
            <div className="nav-logo-text">
              AMUSA
              <small>Asoc. Mutual Unión Social Argentina</small>
            </div>
          </a>
          <ul className="nav-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#beneficios">Beneficios</a></li>
            <li><a href="#prestamos">Préstamos</a></li>
            <li><a href="#nosotros">Quiénes somos</a></li>
            <li><a href="#contacto" className="nav-cta">Contacto</a></li>
          </ul>
          <button className="mobile-toggle" aria-label="Menú">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="inicio">
        <div className="hero-inner">
          <div className="hero-logo-block">
            <div className="hero-logo-glow">
              <Logo size={160} />
            </div>
            <h1 className="hero-brand-name">AMUSA</h1>
            <p className="hero-brand-subtitle">Asociación Mutual Unión Social Argentina</p>
          </div>
          <div className="hero-badge">Matrícula BA 3223</div>
          <h2 className="hero-headline">
            Construimos juntos un futuro con{' '}
            <span>protección social</span>
          </h2>
          <p className="hero-text">
            Trabajamos por el bienestar de nuestros asociados, brindando
            servicios de calidad, préstamos accesibles y beneficios exclusivos
            para vos y tu familia.
          </p>
          <div className="hero-buttons">
            <a href="#contacto" className="btn-primary">
              Quiero asociarme <ArrowIcon />
            </a>
            <a href="#servicios" className="btn-secondary">
              Conocer servicios
            </a>
          </div>
          <div className="hero-stats-bar">
            <div className="stat-item">
              <div className="stat-number">+5.000</div>
              <div className="stat-label">Asociados</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">+10</div>
              <div className="stat-label">Servicios</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">+15</div>
              <div className="stat-label">Años</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Compromiso</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="section" id="servicios">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">Nuestros servicios</div>
            <h2 className="section-title">Todo lo que necesitás, en un solo lugar</h2>
            <p className="section-subtitle">
              Brindamos una amplia gama de servicios pensados para mejorar la calidad de vida de nuestros asociados y sus familias.
            </p>
          </div>
          <div className="services-grid">
            {[
              { icon: '💰', title: 'Préstamos personales', desc: 'Créditos accesibles con las mejores tasas del mercado y plazos flexibles para lo que necesites.', color: 'blue' },
              { icon: '🏥', title: 'Servicios de salud', desc: 'Acceso a consultorios médicos, odontología y diagnóstico por imágenes para vos y tu familia.', color: 'green' },
              { icon: '⚖️', title: 'Asesoramiento legal', desc: 'Orientación jurídica profesional para consultas civiles, laborales y previsionales.', color: 'blue' },
              { icon: '📊', title: 'Asesoramiento contable', desc: 'Ayuda profesional para monotributo, facturación y trámites impositivos.', color: 'green' },
              { icon: '🎓', title: 'Subsidios y ayudas', desc: 'Subsidios por nacimiento, fallecimiento y otras situaciones especiales para asociados.', color: 'blue' },
              { icon: '🏪', title: 'Descuentos en comercios', desc: 'Red de comercios adheridos con beneficios exclusivos en farmacias, ópticas y más.', color: 'green' },
              { icon: '💊', title: 'Farmacias y ópticas', desc: 'Convenios especiales con descuentos en medicamentos, lentes y más productos de salud.', color: 'blue' },
              { icon: '🌴', title: 'Turismo y recreación', desc: 'Acceso a alojamiento, paquetes turísticos y actividades recreativas a precios preferenciales.', color: 'green' },
              { icon: '🤝', title: 'Programas sociales', desc: 'Iniciativas comunitarias y programas de desarrollo social para fortalecer la comunidad.', color: 'blue' },
            ].map((s, i) => (
              <div className="service-card" key={i}>
                <div className={`service-icon ${s.color}`}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="section section-alt" id="beneficios">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">Beneficios para asociados</div>
            <h2 className="section-title">Ventajas de ser parte de AMUSA</h2>
            <p className="section-subtitle">
              Al asociarte accedés a un mundo de beneficios pensados para tu bienestar y el de tu familia.
            </p>
          </div>
          <div className="benefits-grid">
            <div className="benefits-list">
              {[
                { title: 'Acceso a préstamos con tasas preferenciales', desc: 'Financiamiento accesible con cuotas que se adaptan a tu capacidad de pago.' },
                { title: 'Red de descuentos en comercios adheridos', desc: 'Ahorrá en farmacias, ópticas, indumentaria y servicios con tu credencial de asociado.' },
                { title: 'Cobertura de servicios de salud', desc: 'Consultá con médicos, odontólogos y accedé a estudios de diagnóstico.' },
                { title: 'Subsidios por eventos especiales', desc: 'Recibí ayuda económica en momentos importantes: nacimientos, situaciones de necesidad.' },
                { title: 'Asesoramiento profesional gratuito', desc: 'Consultas legales y contables sin costo adicional para todos los asociados.' },
                { title: 'Turismo y recreación', desc: 'Disfrutá de alojamiento y actividades recreativas a precios especiales.' },
              ].map((b, i) => (
                <div className="benefit-item" key={i}>
                  <div className="benefit-check">&#10003;</div>
                  <div>
                    <h4>{b.title}</h4>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="benefits-cta-card">
              <h3>Unite a AMUSA hoy</h3>
              <p>
                Formá parte de una comunidad que crece día a día. Asociarte es simple,
                rápido y te abre las puertas a todos nuestros servicios y beneficios.
              </p>
              <a href="#contacto" className="btn-white">
                Quiero asociarme <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRÉSTAMOS */}
      <section className="section" id="prestamos">
        <div className="section-inner">
          <div className="prestamos-wrapper">
            <div className="prestamos-content">
              <h2>Solicitá tu préstamo personal</h2>
              <p>
                En AMUSA te ofrecemos préstamos con las mejores condiciones del mercado.
                Tasas accesibles, plazos flexibles y una atención personalizada para que
                puedas cumplir tus objetivos.
              </p>
              <a href="#contacto" className="btn-white">
                Solicitar préstamo <ArrowIcon />
              </a>
            </div>
            <div className="prestamos-features">
              {[
                { icon: '📋', text: 'Requisitos mínimos para asociados' },
                { icon: '📉', text: 'Las mejores tasas del mercado mutual' },
                { icon: '🕐', text: 'Aprobación rápida y sin vueltas' },
                { icon: '📅', text: 'Plazos flexibles hasta 48 cuotas' },
                { icon: '🔒', text: 'Descuento por recibo de haberes' },
              ].map((f, i) => (
                <div className="prestamo-feature" key={i}>
                  <div className="prestamo-feature-icon">{f.icon}</div>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="section section-alt" id="nosotros">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-text">
              <div className="section-label">Quiénes somos</div>
              <h2>Más de 15 años trabajando por nuestros asociados</h2>
              <p>
                AMUSA — Asociación Mutual Unión Social Argentina — es una entidad mutual
                inscripta ante el INAES, dedicada a brindar servicios de calidad y
                promover el bienestar integral de nuestros asociados y sus familias.
              </p>
              <p>
                Nuestra misión es construir una red de protección social accesible,
                transparente y solidaria, basada en los principios del mutualismo:
                ayuda mutua, solidaridad, igualdad y democracia.
              </p>
            </div>
            <div className="about-values">
              {[
                { emoji: '🤝', title: 'Solidaridad', desc: 'Nos apoyamos mutuamente' },
                { emoji: '🛡️', title: 'Protección', desc: 'Cuidamos a nuestros socios' },
                { emoji: '⚖️', title: 'Transparencia', desc: 'Gestión clara y abierta' },
                { emoji: '🌱', title: 'Crecimiento', desc: 'Evolucionamos constantemente' },
              ].map((v, i) => (
                <div className="value-card" key={i}>
                  <div className="value-emoji">{v.emoji}</div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="section" id="contacto">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">Contacto</div>
            <h2 className="section-title">Ponete en contacto con nosotros</h2>
            <p className="section-subtitle">
              Completá el formulario o contactanos directamente. Estamos para ayudarte.
            </p>
          </div>
          <div className="contact-grid">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre</label>
                  <input type="text" id="nombre" placeholder="Tu nombre" />
                </div>
                <div className="form-group">
                  <label htmlFor="apellido">Apellido</label>
                  <input type="text" id="apellido" placeholder="Tu apellido" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="tu@email.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="telefono">Teléfono</label>
                  <input type="tel" id="telefono" placeholder="11-1234-5678" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="asunto">Asunto</label>
                <select id="asunto">
                  <option value="">Seleccioná un asunto</option>
                  <option value="asociarse">Quiero asociarme</option>
                  <option value="prestamo">Consulta por préstamo</option>
                  <option value="servicios">Consulta por servicios</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea id="mensaje" placeholder="Escribí tu consulta..."></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Enviar mensaje <ArrowIcon />
              </button>
            </form>
            <div className="contact-info">
              {[
                { icon: '📍', title: 'Dirección', text: 'Av. Principal 1234, CABA, Argentina' },
                { icon: '📞', title: 'Teléfono', text: '(011) 1234-5678' },
                { icon: '✉️', title: 'Email', text: 'unionsocialargentina@hotmail.com' },
                { icon: '🕐', title: 'Horario de atención', text: 'Lunes a Viernes de 9:00 a 17:00 hs' },
              ].map((c, i) => (
                <div className="contact-info-card" key={i}>
                  <div className="contact-info-icon">{c.icon}</div>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.text}</p>
                  </div>
                </div>
              ))}
              <div className="contact-map">
                Mapa — Integrar Google Maps aquí
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-brand-logo">
                <Logo size={36} color1="#85B7EB" color2="#5DCAA5" />
                AMUSA
              </div>
              <p>
                Asociación Mutual Unión Social Argentina. Comprometidos con el
                bienestar y la protección de nuestros asociados desde hace más de 15 años.
              </p>
            </div>
            <div>
              <h4>Enlaces</h4>
              <ul className="footer-links">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#servicios">Servicios</a></li>
                <li><a href="#beneficios">Beneficios</a></li>
                <li><a href="#prestamos">Préstamos</a></li>
                <li><a href="#nosotros">Quiénes somos</a></li>
              </ul>
            </div>
            <div>
              <h4>Servicios</h4>
              <ul className="footer-links">
                <li><a href="#servicios">Préstamos personales</a></li>
                <li><a href="#servicios">Servicios de salud</a></li>
                <li><a href="#servicios">Asesoramiento legal</a></li>
                <li><a href="#servicios">Turismo</a></li>
                <li><a href="#servicios">Subsidios</a></li>
              </ul>
            </div>
            <div>
              <h4>Contacto</h4>
              <ul className="footer-links">
                <li><a href="#contacto">Formulario</a></li>
                <li><a href="tel:01112345678">(011) 1234-5678</a></li>
                <li><a href="mailto:unionsocialargentina@hotmail.com">unionsocialargentina@hotmail.com</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 AMUSA — Asociación Mutual Unión Social Argentina. Todos los derechos reservados.</span>
            <div className="footer-legal">
              <span>Matrícula BA 3223</span>
              <span>|</span>
              <span>CUIT 30-71870580-7</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
