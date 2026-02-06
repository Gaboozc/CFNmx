import React from "react";

function Eventos() {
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
    <section className="section section--light" id="events">
      <div className="container">
        <div className="section__header">
          <h2>Próximos Eventos</h2>
          <p>Únete a Nosotros - Eventos diseñados para fortalecer tu fe, conectar con otros creyentes y crecer en comunidad.</p>
        </div>
        <div className="grid grid--3">
          {events.map((event) => (
            <article key={event.title} className="card">
              <h3>{event.title}</h3>
              <p><strong>{event.day}</strong></p>
              <p>Hora: {event.time}</p>
              <p>Lugar: {event.location}</p>
              <a href="#" onClick={(e) => e.preventDefault()}>Más información →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Eventos;
