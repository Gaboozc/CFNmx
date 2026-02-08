import React from "react";

function Eventos() {
  const schedules = [
    {
      day: "Martes",
      services: [
        { time: "06:00 - 07:00", name: "Oracion Rosh", note: "Presencial" }
      ]
    },
    {
      day: "Miercoles",
      services: [
        { time: "19:00 - 20:30", name: "Reunion General" }
      ]
    },
    {
      day: "Jueves",
      services: [
        { time: "10:00 - 11:00", name: "Reunion de Mujeres en Unidad" },
        { time: "Por la tarde", name: "Grupos Familiares" }
      ]
    },
    {
      day: "Viernes",
      services: [
        { time: "19:00 - 20:30", name: "Reunion de Oracion" }
      ]
    },
    {
      day: "Sabado",
      services: [
        { time: "17:00 - 18:00", name: "Reunion de Jovenes" },
        { time: "19:00 - 20:30", name: "Reunion de Matrimonios (Cada 15 dias)" }
      ]
    },
    {
      day: "Domingo",
      services: [
        { time: "08:00 - 09:30", name: "Reunion General" },
        { time: "10:00 - 12:00", name: "Reunion General" },
        { time: "12:30 - 14:00", name: "Reunion General" }
      ]
    }
  ];

  const events = [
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
  ];

  return (
    <>
      <section className="section section--accent schedule-section" id="schedule">
        <div className="container">
          <div className="section__header schedule__header">
            <div className="schedule__icon">🕒</div>
            <h2>Horarios de Servicio</h2>
            <p>Te esperamos en nuestras reuniones semanales. Ven y se parte de nuestra familia.</p>
          </div>
          <div className="schedule-grid">
            {schedules.map((schedule) => (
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
              <h3>Ubicacion</h3>
              <p>20 de Noviembre 50, Coacalco, 55718<br />San Francisco Coacalco, Mex</p>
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
              <p>Esperamos verte pronto.<br />No se requiere registro previo</p>
              <p style={{ marginTop: "1rem", fontSize: "0.95rem", color: "rgba(255,255,255,0.85)" }}>
                Si es tu primera vez, llega 15 minutos antes para darte la bienvenida.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light" id="events">
        <div className="container">
          <div className="section__header">
            <h2>Proximos Eventos</h2>
            <p>Unete a nosotros - Eventos disenados para fortalecer tu fe, conectar con otros creyentes y crecer en comunidad.</p>
          </div>
          <div className="grid grid--3">
            {events.map((event) => (
              <article key={event.title} className="card">
                <h3>{event.title}</h3>
                <p><strong>{event.day}</strong></p>
                <p>Hora: {event.time}</p>
                <p>Lugar: {event.location}</p>
                <a href="#" onClick={(e) => e.preventDefault()}>Mas informacion →</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Eventos;
