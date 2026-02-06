import React from "react";

function Predicaciones() {
  const sermons = [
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
  ];

  return (
    <section className="section" id="sermons">
      <div className="container">
        <div className="section__header">
          <span className="eyebrow">Predicaciones</span>
          <h2>Palabra que Transforma</h2>
          <p>Mensajes que edifican, inspiran y desafían. Encuentra enseñanza bíblica relevante para tu vida diaria.</p>
        </div>
        <div className="grid grid--3">
          {sermons.map((sermon) => (
            <article key={sermon.title} className="card">
              <h3>{sermon.title}</h3>
              <p className="sermon-speaker">{sermon.speaker}</p>
              <p className="sermon-date">{sermon.date}</p>
              <a href="#" onClick={(e) => e.preventDefault()}>Ver más →</a>
            </article>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href="#" onClick={(e) => e.preventDefault()} className="btn btn--primary">Ver todas las predicaciones</a>
        </div>
      </div>
    </section>
  );
}

export default Predicaciones;
