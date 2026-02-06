import React from "react";

function Horarios() {
  return (
    <section className="section section--accent schedule-section">
      <div className="container">
        <div className="section__header schedule__header">
          <div className="schedule__icon">🕒</div>
          <h2>Horarios de Servicio</h2>
          <p>Te esperamos en nuestras reuniones semanales. Ven y sé parte de nuestra familia.</p>
        </div>
        <div className="schedule-grid">
          {[
            {
              day: "Martes",
              services: [
                { time: "06:00 - 07:00", name: "Oración Rosh", note: "Presencial" }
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
                { time: "Por la tarde", name: "Grupos Familiares" }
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
            <article key={schedule.day} className="schedule-card">
              <div className="schedule-card__header">
                <span className="schedule-card__icon">📅</span>
                <h3>{schedule.day}</h3>
              </div>
              <div className="schedule-card__divider"></div>
              <div className="schedule-card__body">
                {schedule.services.map((service, idx) => (
                  <div key={idx} className="schedule-service">
                    <span className="schedule-time">{service.time}</span>
                    <p className="schedule-name">
                      {service.name}
                      {service.note && <span className="schedule-note"> ({service.note})</span>}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="schedule-info-grid">
          <div className="schedule-info-card">
            <div className="schedule-info-icon">📍</div>
            <h3>Ubicación</h3>
            <p>20 de Noviembre 50, Coacalco, 55718<br />San Francisco Coacalco, Méx</p>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=20+de+Noviembre+50,+Coacalco,+55718" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn--ghost"
              style={{ marginTop: "1rem" }}
            >
              Ver en el mapa
            </a>
          </div>
          <div className="schedule-info-card">
            <div className="schedule-info-icon">🗓️</div>
            <h3>Primera Visita</h3>
            <p>¡Esperamos verte pronto!<br />No se requiere registro previo</p>
            <p style={{ marginTop: "1rem", fontSize: "0.95rem", color: "rgba(255,255,255,0.85)" }}>
              Si es tu primera vez, llega 15 minutos antes para darte la bienvenida.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Horarios;
