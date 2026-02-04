function Schedule() {
  const schedules = [
    {
      day: "Domingo",
      services: [
        { time: "10:00 AM", name: "Servicio Principal", description: "Adoración y predicación para toda la familia" },
        { time: "12:00 PM", name: "Segundo Servicio", description: "Mismo mensaje en diferente horario" },
        { time: "6:00 PM", name: "Servicio Vespertino", description: "Tiempo de adoración y oración" }
      ]
    },
    {
      day: "Miércoles",
      services: [
        { time: "7:00 PM", name: "Estudio Bíblico", description: "Profundizando en la Palabra" }
      ]
    },
    {
      day: "Viernes",
      services: [
        { time: "7:30 PM", name: "Reunión Juvenil", description: "Para jóvenes de 13 a 25 años" }
      ]
    }
  ];

  return (
    <section className="schedule">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Horarios de Reunión</h2>
          <p className="section-description">Te esperamos en nuestras reuniones semanales</p>
        </div>
        
        <div className="schedule__grid">
          {schedules.map((schedule, index) => (
            <div key={index} className="schedule-card">
              <h3 className="schedule-card__day">{schedule.day}</h3>
              <div className="schedule-card__services">
                {schedule.services.map((service, idx) => (
                  <div key={idx} className="service-item">
                    <div className="service-item__time">{service.time}</div>
                    <div className="service-item__info">
                      <h4>{service.name}</h4>
                      <p>{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="schedule__cta">
          <p>¿Primera vez? Te ayudamos a planear tu visita</p>
          <button className="btn btn--primary">Planea tu visita</button>
        </div>
      </div>
    </section>
  );
}

export default Schedule;
