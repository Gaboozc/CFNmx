function Events() {
  const events = [
    {
      id: 1,
      date: { day: "15", month: "MAR" },
      title: "Conferencia Familiar 2026",
      description: "Tres días de enseñanza, adoración y comunión para fortalecer tu familia.",
      time: "Viernes a Domingo",
      location: "Auditorio Principal"
    },
    {
      id: 2,
      date: { day: "22", month: "MAR" },
      title: "Retiro de Jóvenes",
      description: "Fin de semana de aventura, diversión y crecimiento espiritual.",
      time: "Sábado 9:00 AM",
      location: "Centro Recreativo"
    },
    {
      id: 3,
      date: { day: "05", month: "ABR" },
      title: "Taller de Matrimonios",
      description: "Herramientas prácticas para construir un matrimonio sólido y duradero.",
      time: "Sábado 10:00 AM",
      location: "Sala de Conferencias"
    }
  ];

  return (
    <section className="events">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Próximos Eventos</h2>
          <p className="section-description">Únete a nuestras actividades especiales</p>
        </div>
        
        <div className="events__grid">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-card__date">
                <span className="event-card__day">{event.date.day}</span>
                <span className="event-card__month">{event.date.month}</span>
              </div>
              <div className="event-card__content">
                <h3 className="event-card__title">{event.title}</h3>
                <p className="event-card__description">{event.description}</p>
                <div className="event-card__details">
                  <span>🕐 {event.time}</span>
                  <span>📍 {event.location}</span>
                </div>
                <button className="btn btn--outline">Más información</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="events__view-all">
          <button className="btn btn--secondary">Ver todos los eventos</button>
        </div>
      </div>
    </section>
  );
}

export default Events;
