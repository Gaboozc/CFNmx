import React from "react";

const quickLinks = [
  { name: "Inicio", id: "hero" },
  { name: "Quiénes Somos", id: "about" },
  { name: "Ministerios", id: "ministries" },
  { name: "Predicaciones", id: "sermons" },
  { name: "Eventos", id: "events" },
  { name: "Contacto", id: "contact" }
];

const highlights = [
  {
    label: "Familias atendidas",
    value: "12K+"
  },
  {
    label: "Programas activos",
    value: "25+"
  },
  {
    label: "Voluntarios",
    value: "300+"
  },
  {
    label: "Años de impacto",
    value: "18"
  }
];

function App() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="page">
      <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <div className="container nav__content">
          <div className="logo">
            <span>LogoCFN Coacalco</span>
            <small>Centro Familiar Para las Naciones</small>
            <small>Coacalco</small>
          </div>
          <div className="nav__links">
            {quickLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main>
        <section className="hero" id="hero">
          <div className="container hero__content">
            <div className="hero__copy">
              <h1>
                Centro Familiar para las Naciones
              </h1>
              <p>Coacalco</p>
              <div className="hero__actions">
                <button className="btn btn--primary">Conoce más</button>
                <button className="btn btn--ghost">Ver horarios</button>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section__header">
              <span className="eyebrow">Quiénes Somos</span>
              <h2>Una Familia con Propósito</h2>
              <p>Somos una iglesia evangélica cristiana donde cada persona es valorada y bienvenida. En CFN Coacalco vivimos en amor, respeto y adoración genuina, honrando al Padre, al Hijo y al Espíritu Santo. Enseñamos sana doctrina, reconocemos los dones del Espíritu y preparamos a quienes desean servir a Dios.</p>
            </div>
            <div className="grid grid--4">
              {[
                {
                  icon: "❤️",
                  title: "Misión",
                  desc: "CFN es mi casa, dónde Cristo edifica mi familia, somos formados como siervos, adoramos al cordero de Dios, y hombro a hombro establecemos su Reino."
                },
                {
                  icon: "🎯",
                  title: "Visión",
                  desc: "Bendecir a todas las familias de la tierra. -- ' y serán benditas en ti todas las familias de la tierra. Gen 12:3' --"
                },
                {
                  icon: "👥",
                  title: "Comunidad",
                  desc: "Un lugar donde cada persona encuentra su propósito, crece en fe y es equipada para servir con excelencia dentro y fuera de la iglesia."
                },
                {
                  icon: "✨",
                  title: "Valores",
                  desc: "Vivimos con integridad, excelencia y compasión, restaurando familias y promoviendo valores que transforman nuestra comunidad conforme a las enseñanzas de la Biblia."
                }
              ].map((item) => (
                <article key={item.title} className="card card--shadow">
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light">
          <div className="container">
            <div className="section__header">
              <span className="eyebrow">Nuestra Historia</span>
              <h2>Un historia de fe a lo largo de los años.</h2>
              <p>Desde 1997 hasta hoy, Dios ha escrito una historia increíble de fe, crecimiento y compromiso con las familias en Coacalco y las naciones.</p>
            </div>
            <div className="history-grid">
              <div className="history-image">
                <div className="history-badge">2025 - Presente y Futuro</div>
                <p>Hoy somos una familia de más de 500 personas comprometidas con transformar Coacalco y las naciones. Continuamos creciendo con nuevos proyectos, instalaciones renovadas y una visión clara de impacto.</p>
              </div>
              <div className="history-actions">
                <button className="btn btn--primary">Conoce Más</button>
                <p className="history-text">Descubre nuestra historia completa desde 1997</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--light">
          <div className="container">
            <div className="section__header">
              <h2>Liderazgo</h2>
              <p>Nuestros Pastores - Un equipo de siervos apasionados, comprometidos con guiar a nuestra comunidad hacia el propósito de Dios con integridad, amor y excelencia.</p>
            </div>
            <div className="grid grid--2">
              {[
                {
                  name: "Pastor Jonas Fernandez",
                  title: "Pastor Principal",
                  bio: "Líder visionario con más de 20 años de experiencia ministerial. Apasionado por enseñar la Palabra y edificar familias fuertes en Cristo.",
                  birthday: "30 de Agosto",
                  hobbies: "Lectura, Conocer lugares nuevos, Tomar un buen café, Ir al cine",
                  verse: "Josué 1:9"
                },
                {
                  name: "Pastora Xenia Duarte",
                  title: "Pastora Principal",
                  bio: "Comprometida con el cuidado pastoral de las familias. Lidera el ministerio de mujeres y consejería con amor y sabiduría.",
                  birthday: "20 de Diciembre",
                  hobbies: "Jardinería, Cocina, Caminatas al aire libre",
                  verse: "Proverbios 31:25"
                }
              ].map((pastor) => (
                <div key={pastor.name} className="pastor-card">
                  <h3>{pastor.name}</h3>
                  <p className="pastor-title">{pastor.title}</p>
                  <p className="pastor-bio">{pastor.bio}</p>
                  <div className="pastor-details">
                    <p><strong>Cumpleaños:</strong> {pastor.birthday}</p>
                    <p><strong>Hobbies:</strong> {pastor.hobbies}</p>
                    <p><strong>Versículo Favorito:</strong> {pastor.verse}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="ministries">
          <div className="container">
            <div className="section__header">
              <h2>Ministerios</h2>
              <p>Encuentra tu Lugar - Cada persona tiene un lugar especial en nuestra familia. Descubre dónde puedes servir, crecer y hacer la diferencia.</p>
              <p className="ministry-subtitle">Unidos en Comunidad - Juntos somos más fuertes. Cada ministerio trabaja en armonía para edificar el Reino.</p>
            </div>
            <div className="grid grid--3">
              {[
                { name: "Alabanza y Adoración", desc: "Adoración que conecta corazones con el cielo" },
                { name: "Jóvenes", desc: "Empoderar líderes jóvenes con propósito y pasión" },
                { name: "Enseñanza", desc: "Palabra profunda que transforma vidas" },
                { name: "Servicio", desc: "Impactando nuestra comunidad con amor práctico" },
                { name: "Niños", desc: "Formando la próxima generación con valores y amor" },
                { name: "Evangelismo", desc: "Llevando las buenas nuevas a toda criatura" }
              ].map((ministry) => (
                <article key={ministry.name} className="card">
                  <h3>{ministry.name}</h3>
                  <p>{ministry.desc}</p>
                  <a href="#">Más información →</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light" id="events">
          <div className="container">
            <div className="section__header">
              <h2>Próximos Eventos</h2>
              <p>Únete a Nosotros - Eventos diseñados para fortalecer tu fe, conectar con otros creyentes y crecer en comunidad.</p>
            </div>
            <div className="grid grid--3">
              {[
                {
                  title: "Reunión de Jóvenes",
                  day: "Todos los Sábados",
                  time: "5:00 PM",
                  location: "CFN Coacalco"
                },
                {
                  title: "Oración Rosh",
                  day: "Martes",
                  time: "6:00 AM",
                  location: "CFN Coacalco"
                },
                {
                  title: "Reunión de Oración",
                  day: "Viernes",
                  time: "7:00 PM",
                  location: "En línea y/o presencial"
                },
                {
                  title: "Grupos Familiares",
                  day: "Jueves",
                  time: "7:00 PM",
                  location: "CFN Coacalco"
                },
                {
                  title: "Reunión Miércoles",
                  day: "Miércoles",
                  time: "7:00 PM",
                  location: "En línea y/o presencial"
                },
                {
                  title: "Reunión de Matrimonios",
                  day: "Sábados cada 15 días",
                  time: "7:00 PM",
                  location: "CFN Coacalco"
                },
                {
                  title: "Mujeres en Unidad",
                  day: "Jueves",
                  time: "10:00 AM",
                  location: "CFN Coacalco"
                },
                {
                  title: "Reuniones Dominicales",
                  day: "Domingo",
                  time: "8:00 AM | 10:00 AM | 12:30 PM",
                  location: "Templo CFN Coacalco"
                }
              ].map((event) => (
                <article key={event.title} className="card">
                  <h3>{event.title}</h3>
                  <p><strong>{event.day}</strong></p>
                  <p>Hora: {event.time}</p>
                  <p>Lugar: {event.location}</p>
                  <a href="#">Más información →</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--accent">
          <div className="container">
            <div className="section__header">
              <div className="offering-icon">❤️</div>
              <h2>Ofrenda en el Reino</h2>
              <p>Tu generosidad permite que más vidas sean transformadas, familias restauradas y comunidades impactadas con el amor de Cristo.</p>
            </div>
            <div className="offering-grid">
              <div className="offering-card">
                <h3>Sostenimiento del ministerio y sus programas</h3>
              </div>
              <div className="offering-card">
                <h3>Apoyo a familias y comunidad local</h3>
              </div>
              <div className="offering-card">
                <h3>Misiones y alcance evangelístico</h3>
              </div>
            </div>
            <div className="offering-content">
              <h3>Haz la diferencia hoy</h3>
              <p>Cada ofrenda, sin importar el monto, ayuda a expandir el Reino y transformar vidas en nuestra comunidad y más allá.</p>
              <div className="offering-form">
                <input type="number" placeholder="Cantidad" min="0" />
                <button className="btn btn--primary">Hacer Transferencia</button>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="sermons">
          <div className="container">
            <div className="section__header">
              <span className="eyebrow">Predicaciones</span>
              <h2>Palabra que Transforma</h2>
              <p>Mensajes que edifican, inspiran y desafían. Encuentra enseñanza bíblica relevante para tu vida diaria.</p>
            </div>
            <div className="grid grid--3">
              {[
                {
                  title: "Visión Celestial",
                  speaker: "Pastor: Jonás Fernández",
                  date: "2 de febrero, 2026"
                },
                {
                  title: "Reunión de damas en vivo",
                  speaker: "CFN Comunicaciones",
                  date: "30 de enero, 2026"
                },
                {
                  title: "Sana tus heridas",
                  speaker: "Samuel Mendoza",
                  date: "29 de enero, 2026"
                },
                {
                  title: "Creciendo y dando de gracia lo que de gracia recibimos",
                  speaker: "Pastora Xenia Duarte",
                  date: "26 de enero, 2026"
                },
                {
                  title: "REUNIÓN DE DAMAS",
                  speaker: "CFN Comunicaciones",
                  date: "23 de enero, 2026"
                },
                {
                  title: "Quita el calzado de tus pies",
                  speaker: "Pastor Jonás Fernández",
                  date: "22 de enero, 2026"
                }
              ].map((sermon) => (
                <article key={sermon.title} className="card">
                  <h3>{sermon.title}</h3>
                  <p className="sermon-speaker">{sermon.speaker}</p>
                  <p className="sermon-date">{sermon.date}</p>
                  <a href="#">Ver más →</a>
                </article>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <a href="#" className="btn btn--primary">Ver todas las predicaciones</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__header">
              <h2>Horarios de Servicio</h2>
              <p>Te esperamos en nuestras reuniones semanales. Ven y sé parte de nuestra familia.</p>
            </div>
            <div className="grid grid--2">
              {[
                {
                  day: "Martes",
                  services: [
                    { time: "06:00 - 07:00", name: "Oración Rosh", location: "Presencial" }
                  ]
                },
                {
                  day: "Miércoles",
                  services: [
                    { time: "19:00 - 20:30", name: "Reunión General" }
                  ]
                },
                {
                  day: "Jueves",
                  services: [
                    { time: "10:00 - 11:00", name: "Reunión de Mujeres en Unidad" },
                    { time: "19:00 - 21:00", name: "Grupos Familiares" }
                  ]
                },
                {
                  day: "Viernes",
                  services: [
                    { time: "19:00 - 20:30", name: "Reunión de Oración" }
                  ]
                },
                {
                  day: "Sábado",
                  services: [
                    { time: "17:00 - 18:00", name: "Reunión de Jóvenes" },
                    { time: "19:00 - 20:30", name: "Reunión de Matrimonios (Cada 15 días)" }
                  ]
                },
                {
                  day: "Domingo",
                  services: [
                    { time: "08:00 - 09:30", name: "Reunión General" },
                    { time: "10:00 - 12:00", name: "Reunión General" },
                    { time: "12:30 - 14:00", name: "Reunión General" }
                  ]
                }
              ].map((schedule) => (
                <div key={schedule.day} className="card">
                  <h3>{schedule.day}</h3>
                  {schedule.services.map((service, idx) => (
                    <div key={idx} className="service-item">
                      <div className="service-time">{service.time}</div>
                      <div className="service-info">
                        <h4>{service.name}</h4>
                        {service.location && <p>{service.location}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light">
          <div className="container">
            <div className="section__header">
              <h2>Ubicación</h2>
              <p>20 de Noviembre 50, Coacalco, 55718<br />San Francisco Coacalco, Méx</p>
              <p><strong>Primera Visita:</strong> ¡Esperamos verte pronto! No se requiere registro previo</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__header">
              <h2>Blog y Recursos</h2>
              <p>
                Artículos y recursos para tu crecimiento espiritual
              </p>
            </div>
            <div className="grid grid--3">
              {[
                {
                  category: "Familia",
                  title: "5 claves para fortalecer la comunicación familiar",
                  excerpt: "Descubre herramientas prácticas para mejorar la comunicación en tu hogar.",
                  date: "1 Febrero 2026",
                  readTime: "5 min"
                },
                {
                  category: "Fe",
                  title: "Cómo mantener tu vida devocional en tiempos ocupados",
                  excerpt: "Consejos prácticos para no descuidar tu tiempo con Dios.",
                  date: "28 Enero 2026",
                  readTime: "4 min"
                },
                {
                  category: "Comunidad",
                  title: "El impacto de servir a los demás",
                  excerpt: "Historias de cómo el servicio transforma vidas.",
                  date: "25 Enero 2026",
                  readTime: "6 min"
                }
              ].map((post) => (
                <article key={post.title} className="card">
                  <div className="blog-image"></div>
                  <span className="blog-category">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-meta">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime} lectura</span>
                  </div>
                  <a href="#">Leer más →</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light">
          <div className="container">
            <div className="section__header">
              <h2>Historias que Inspiran</h2>
              <p>
                Conoce cómo Dios está transformando vidas en nuestra comunidad
              </p>
            </div>
            <div className="grid grid--3">
              {[
                {
                  name: "Ana Martínez",
                  role: "Miembro desde 2020",
                  text: "Encontré una familia espiritual que me apoyó en los momentos más difíciles. Este lugar transformó mi vida y la de mis hijos.",
                  image: "👩"
                },
                {
                  name: "Carlos y Laura",
                  role: "Matrimonio",
                  text: "Llegamos con un matrimonio en crisis y encontramos esperanza. Hoy somos líderes de matrimonios ayudando a otras parejas.",
                  image: "👫"
                },
                {
                  name: "Roberto Sánchez",
                  role: "Voluntario",
                  text: "Servir en los diferentes ministerios me ha permitido descubrir mis dones y usarlos para impactar a mi comunidad.",
                  image: "👨"
                }
              ].map((testimonial) => (
                <article key={testimonial.name} className="card card--outline">
                  <div className="testimonial-quote">"</div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{testimonial.image}</div>
                    <div>
                      <h4>{testimonial.name}</h4>
                      <p className="testimonial-role">{testimonial.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="section__header">
              <h2>Contáctanos</h2>
              <p>Nos Encantaría Conocerte - ¿Tienes preguntas? ¿Quieres visitarnos? Estamos aquí para ti. Ponte en contacto y sé parte de nuestra familia.</p>
            </div>
            <div className="contact__grid">
              <div className="contact__info">
                <div className="contact__detail">
                  <div className="contact__detail-icon">📍</div> 
                  <div>
                    <h4>Ubicación</h4>
                    <p>20 de Noviembre 50, Coacalco, 55718<br />San Francisco Coacalco, Méx.</p>
                  </div>
                </div>
                
                <div className="contact__detail">
                  <div className="contact__detail-icon">📞</div>
                  <div>
                    <h4>Teléfono</h4>
                    <p>+52 56 4828 3983</p>
                  </div>
                </div>
                
                <div className="contact__detail">
                  <div className="contact__detail-icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p>contacto@cfn.org.mx</p>
                  </div>
                </div>
                
                <div className="contact__detail">
                  <div className="contact__detail-icon">📱</div>
                  <div>
                    <h4>Síguenos en Redes</h4>
                    <p>Facebook: /cfnac<br />Instagram: /cfn_coacalco<br />Tik tok: /cfn_coacalco<br />Youtube: cfncomunicaciones<br />Spotify: CFN predicaciones</p>
                  </div>
                </div>
              </div>
              
              <div className="contact__form-container">
                <form className="contact__form">
                  <h3>Envíanos un mensaje</h3>
                  
                  <div className="form-group">
                    <label htmlFor="name">Nombre</label>
                    <input type="text" id="name" name="name" placeholder="Tu nombre" required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="lastname">Apellido</label>
                    <input type="text" id="lastname" name="lastname" placeholder="Tu apellido" />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="tu@email.com" required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Teléfono</label>
                    <input type="tel" id="phone" name="phone" placeholder="+52 55 1234 5678" />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Mensaje</label>
                    <textarea id="message" name="message" placeholder="¿Cómo podemos ayudarte?" rows="4" required></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn--primary btn--full">
                    Enviar mensaje
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__content">
          <div className="footer__main">
            <div className="footer__logo">
              <span>CFN</span>
              <small>Centro Familiar para las Naciones</small>
            </div>
            <p>
              Una familia con propósito, transformando vidas y edificando comunidad a través del amor de Cristo.
            </p>
          </div>
          <div className="footer__info">
            <div className="footer__section">
              <p><strong>Ubicación</strong></p>
              <p>20 de Noviembre 50, Coacalco, 55718<br />San Francisco Coacalco, Méx.</p>
            </div>
            <div className="footer__section">
              <p><strong>Contacto</strong></p>
              <p>+52 56 4828 3983<br />contacto@cfn.org.mx</p>
            </div>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>&copy; 2026 Centro Familiar para las Naciones Coacalco. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
