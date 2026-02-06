import React from "react";

function Nosotros() {
  return (
    <>
      <section className="section">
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
            <h2>Una historia de fe a lo largo de los años.</h2>
            <p>Desde 1997 hasta hoy, Dios ha escrito una historia increíble de fe, crecimiento y compromiso con las familias en Coacalco y las naciones.</p>
          </div>
          <div className="history-grid">
            <div className="history-image">
              <div className="history-badge">2025 - Presente y Futuro</div>
              <p>Hoy somos una familia de más de 500 personas comprometidas con transformar Coacalco y las naciones. Continuamos creciendo con nuevos proyectos, instalaciones renovadas y una visión clara de impacto.</p>
            </div>
            <div className="history-actions">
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
    </>
  );
}

export default Nosotros;
