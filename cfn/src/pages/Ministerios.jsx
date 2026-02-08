import React, { useState } from "react";

function Ministerios() {
  const [openArea, setOpenArea] = useState("Pastores Principales");

  const orgAreas = [
    {
      title: "Pastores Principales",
      roles: ["Pastor Jonas Fernandez", "Pastora Xenia Duarte"]
    },
    {
      title: "Direccion Ministerial",
      roles: [
        "Coordinacion de Alabanza",
        "Formacion y Ensenanza",
        "Familias y Consejeria"
      ]
    },
    {
      title: "Departamentos",
      roles: [
        "Ninos",
        "Jovenes",
        "Matrimonios",
        "Evangelismo",
        "Ujieres",
        "Comunicaciones"
      ]
    }
  ];

  const ministries = [
    { name: "Alabanza y Adoracion", desc: "Adoracion que conecta corazones con el cielo" },
    { name: "Jovenes", desc: "Empoderar lideres jovenes con proposito y pasion" },
    { name: "Ensenanza", desc: "Palabra profunda que transforma vidas" },
    { name: "Servicio", desc: "Impactando nuestra comunidad con amor practico" },
    { name: "Ninos", desc: "Formando la proxima generacion con valores y amor" },
    { name: "Evangelismo", desc: "Llevando las buenas nuevas a toda criatura" }
  ];

  const handleToggle = (title) => {
    setOpenArea((current) => (current === title ? "" : title));
  };

  return (
    <>
      <section className="section" id="ministries">
        <div className="container">
          <div className="section__header">
            <h2>Ministerios</h2>
            <p>Encuentra tu Lugar - Cada persona tiene un lugar especial en nuestra familia. Descubre donde puedes servir, crecer y hacer la diferencia.</p>
            <p className="ministry-subtitle">Unidos en Comunidad - Juntos somos mas fuertes. Cada ministerio trabaja en armonia para edificar el Reino.</p>
          </div>
          <div className="grid grid--3">
            {ministries.map((ministry) => (
              <article key={ministry.name} className="card">
                <h3>{ministry.name}</h3>
                <p>{ministry.desc}</p>
                <a href="#" onClick={(e) => e.preventDefault()}>Mas informacion →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light" id="org-chart">
        <div className="container">
          <div className="section__header">
            <span className="eyebrow">Organigrama</span>
            <h2>Areas y Departamentos</h2>
            <p>Explora como nos organizamos para servir mejor. Haz clic en cada area para ver sus equipos.</p>
          </div>
          <div className="org-chart">
            {orgAreas.map((area) => {
              const isOpen = openArea === area.title;
              return (
                <div key={area.title} className="card card--shadow org-card">
                  <button
                    type="button"
                    className="org-toggle"
                    onClick={() => handleToggle(area.title)}
                    aria-expanded={isOpen}
                  >
                    <span>{area.title}</span>
                    <span className="org-toggle__icon">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen && (
                    <ul className="org-list">
                      {area.roles.map((role) => (
                        <li key={role}>{role}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Ministerios;
