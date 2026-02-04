const quickLinks = [
  "Inicio",
  "Nosotros",
  "Ministerios",
  "Eventos",
  "Prédicas",
  "Blog",
  "Contacto"
];

const programs = [
  {
    title: "Apoyo Familiar",
    description:
      "Atención integral para fortalecer la unidad familiar y el bienestar emocional."
  },
  {
    title: "Formación y Valores",
    description:
      "Capacitaciones, talleres y actividades formativas para todas las edades."
  },
  {
    title: "Ayuda Comunitaria",
    description:
      "Red de apoyo con iniciativas solidarias y acompañamiento cercano."
  }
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

const news = [
  {
    title: "Jornada de bienestar familiar",
    date: "2 Feb 2026"
  },
  {
    title: "Conferencia: Liderazgo y comunidad",
    date: "28 Ene 2026"
  },
  {
    title: "Apoyo escolar para nuevas generaciones",
    date: "15 Ene 2026"
  }
];

const testimonials = [
  {
    name: "María L.",
    quote:
      "CFN nos ayudó a reconstruir la comunicación en casa y nos dio herramientas reales."
  },
  {
    name: "José R.",
    quote:
      "El acompañamiento es cercano y humano. Sentimos que alguien camina con nosotros."
  }
];

const partners = ["Aliados", "Fundaciones", "Instituciones", "Empresas solidarias"];

function App() {
  return (
    <div className="page">
      <header className="top-bar">
        <div className="container top-bar__content">
          <span>Centro Familiar para las Naciones</span>
          <div className="top-bar__actions">
            <span>info@cfn.org.mx</span>
            <span>+52 (55) 1234-5678</span>
          </div>
        </div>
      </header>

      <nav className="nav">
        <div className="container nav__content">
          <div className="logo">
            <span>CFN</span>
            <small>Centro Familiar para las Naciones</small>
          </div>
          <div className="nav__links">
            {quickLinks.map((link) => (
              <a key={link} href="#">
                {link}
              </a>
            ))}
          </div>
          <button className="btn btn--primary">Donar</button>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="container hero__content">
            <div className="hero__copy">
              <p className="eyebrow">Impacto social y familiar</p>
              <h1>
                Fortalecemos familias para transformar comunidades con propósito y
                esperanza.
              </h1>
              <p>
                CFN impulsa programas de apoyo integral, formación y acompañamiento
                para construir entornos saludables, solidarios y resilientes.
              </p>
              <div className="hero__actions">
                <button className="btn btn--primary">Conoce nuestros programas</button>
                <button className="btn btn--ghost">Agenda una visita</button>
              </div>
              <div className="hero__stats">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero__media">
              <div className="hero__card">
                <h3>Red de apoyo</h3>
                <p>Programas diseñados para cada etapa de la vida.</p>
                <button className="btn btn--light">Solicitar información</button>
              </div>
              <div className="hero__image" />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__header">
              <h2>Nuestras áreas de acción</h2>
              <p>
                Trabajamos con un modelo de acompañamiento integral para fortalecer
                a las familias y crear comunidades más unidas.
              </p>
            </div>
            <div className="grid grid--3">
              {programs.map((program) => (
                <article key={program.title} className="card">
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <a href="#">Ver más</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light">
          <div className="container about">
            <div>
              <p className="eyebrow">Quiénes somos</p>
              <h2>Un centro dedicado al bienestar integral de las familias.</h2>
              <p>
                Somos un equipo multidisciplinario con enfoque en el desarrollo
                humano, la prevención y la formación con valores. Nuestro
                compromiso es impulsar iniciativas que generan un impacto real.
              </p>
              <div className="about__list">
                <div>
                  <strong>Misión</strong>
                  <span>Fortalecer familias para transformar la sociedad.</span>
                </div>
                <div>
                  <strong>Visión</strong>
                  <span>Ser un referente en apoyo familiar en Latinoamérica.</span>
                </div>
              </div>
            </div>
            <div className="about__image" />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__header">
              <h2>Programas destacados</h2>
              <p>Iniciativas activas con impacto directo en la comunidad.</p>
            </div>
            <div className="grid grid--2">
              {["Acompañamiento familiar", "Escuela para padres", "Red solidaria", "Juventud con propósito"].map(
                (program) => (
                  <article key={program} className="card card--shadow">
                    <h3>{program}</h3>
                    <p>
                      Sesiones, talleres y acompañamiento continuo con expertos y
                      voluntarios.
                    </p>
                    <button className="btn btn--link">Conoce más</button>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <section className="section section--accent">
          <div className="container cta">
            <div>
              <h2>Súmate como voluntario o aliado estratégico.</h2>
              <p>
                Buscamos personas e instituciones comprometidas con el bienestar
                familiar. Participa en nuestros proyectos y eventos.
              </p>
            </div>
            <div className="cta__actions">
              <button className="btn btn--light">Quiero participar</button>
              <button className="btn btn--ghost">Descargar informe</button>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container news">
            <div className="section__header">
              <h2>Noticias y eventos</h2>
              <p>Información reciente sobre nuestras actividades.</p>
            </div>
            <div className="grid grid--3">
              {news.map((item) => (
                <article key={item.title} className="card">
                  <span className="chip">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>
                    Conoce las iniciativas más recientes de CFN para seguir
                    fortaleciendo a las familias.
                  </p>
                  <a href="#">Leer más</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light">
          <div className="container testimonials">
            <div>
              <p className="eyebrow">Testimonios</p>
              <h2>Voces que inspiran nuestro trabajo.</h2>
              <p>
                Historias reales de familias que han encontrado apoyo y guía en
                CFN.
              </p>
            </div>
            <div className="testimonials__grid">
              {testimonials.map((item) => (
                <article key={item.name} className="card card--outline">
                  <p>“{item.quote}”</p>
                  <strong>{item.name}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container partners">
            <div className="section__header">
              <h2>Aliados y colaboraciones</h2>
              <p>Trabajamos en red para maximizar el impacto social.</p>
            </div>
            <div className="partners__grid">
              {partners.map((partner) => (
                <div key={partner} className="partner">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__content">
          <div>
            <div className="logo logo--light">
              <span>CFN</span>
              <small>Centro Familiar para las Naciones</small>
            </div>
            <p>
              Organización dedicada al fortalecimiento familiar con programas de
              acompañamiento, formación y apoyo comunitario.
            </p>
          </div>
          <div className="footer__links">
            <div>
              <h4>Enlaces</h4>
              {quickLinks.map((link) => (
                <a key={link} href="#">
                  {link}
                </a>
              ))}
            </div>
            <div>
              <h4>Contacto</h4>
              <span>Ciudad de México</span>
              <span>info@cfn.org.mx</span>
              <span>+52 55 0000 0000</span>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 CFN. Todos los derechos reservados.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
