import React from "react";

function Ministerios() {
  return (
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
              <a href="#" onClick={(e) => e.preventDefault()}>Más información →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ministerios;
