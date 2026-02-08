import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const welcomeVideoUrl = "https://www.youtube.com/embed?listType=user&list=cfncomunicaciones";

  return (
    <>
      <section className="section" id="welcome-video">
        <div className="container">
          <div className="section__header">
            <span className="eyebrow">Bienvenida</span>
            <h2>Video de Bienvenida del Pastor</h2>
            <p>Conoce el corazón de nuestra casa espiritual y la vision que Dios nos ha confiado para servir a las familias.</p>
          </div>
          <div className="media-grid">
            <div className="card card--shadow media-card">
              <div className="media-embed">
                <iframe
                  src={welcomeVideoUrl}
                  title="Video de bienvenida del pastor"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div className="card card--shadow media-card">
              <h3>Una palabra de esperanza</h3>
              <p>
                Nuestro pastor comparte la esencia de CFN Coacalco: una familia con proposito que adora, sirve y
                acompana a otros en su caminar con Cristo.
              </p>
              <div className="media-actions">
                <Link to="/conecta" className="btn btn--ghost">Conecta con nosotros</Link>
                <Link to="/ministerios" className="btn btn--primary">Descubre ministerios</Link>
              </div>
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
            <Link to="/conecta" className="btn btn--primary" style={{ marginTop: '1rem' }}>Conoce nuestra comunidad</Link>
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

    </>
  );
}

export default Home;
