import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const highlights = [
    { label: "Familias atendidas", value: "12K+" },
    { label: "Programas activos", value: "25+" },
    { label: "Voluntarios", value: "300+" },
    { label: "Años de impacto", value: "18" }
  ];

  return (
    <>
      <section className="hero" id="hero">
        <div className="container hero__content">
          <div className="hero__copy">
            <h1>Centro Familiar para las Naciones</h1>
            <p>Coacalco</p>
            <div className="hero__actions">
              <Link to="/nosotros" className="btn btn--primary">Conoce más</Link>
              <Link to="/horarios" className="btn btn--ghost">Ver horarios</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="welcome">
        <div className="container">
          <div className="section__header">
            <span className="eyebrow">Quiénes Somos</span>
            <h2>Una Familia con Propósito</h2>
            <p>Somos una iglesia evangélica cristiana donde cada persona es valorada y bienvenida. En CFN Coacalco vivimos en amor, respeto y adoración genuina, honrando al Padre, al Hijo y al Espíritu Santo. Enseñamos sana doctrina, reconocemos los dones del Espíritu y preparamos a quienes desean servir a Dios.</p>
            <Link to="/nosotros" className="btn btn--primary" style={{ marginTop: '1rem' }}>Ver más sobre nosotros</Link>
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
                title: "Reunión Miércoles",
                day: "Miércoles",
                time: "7:00 PM",
                location: "En línea y/o presencial"
              },
              {
                title: "Reuniones Dominicales",
                day: "Domingo",
                time: "8:00 AM | 10:00 AM | 12:30 PM",
                location: "Templo CFN Coacalco"
              }
            ].map((event, idx) => (
              <article key={idx} className="card">
                <h3>{event.title}</h3>
                <p><strong>{event.day}</strong></p>
                <p>Hora: {event.time}</p>
                <p>Lugar: {event.location}</p>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/eventos" className="btn btn--primary">Ver todos los eventos</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="hero__stats">
            {highlights.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
