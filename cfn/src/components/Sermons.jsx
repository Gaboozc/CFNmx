function Sermons() {
  const sermons = [
    {
      id: 1,
      title: "Fe que transforma",
      speaker: "Pastor Juan Pérez",
      date: "28 Enero 2026",
      series: "Serie: Viviendo con propósito",
      duration: "45 min"
    },
    {
      id: 2,
      title: "El poder de la oración",
      speaker: "Pastora María González",
      date: "21 Enero 2026",
      series: "Serie: Fundamentos de la fe",
      duration: "38 min"
    },
    {
      id: 3,
      title: "Amor en acción",
      speaker: "Pastor Juan Pérez",
      date: "14 Enero 2026",
      series: "Serie: Viviendo con propósito",
      duration: "42 min"
    }
  ];

  return (
    <section className="sermons">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Últimas Prédicas</h2>
          <p className="section-description">
            Escucha los mensajes que están transformando vidas
          </p>
        </div>
        
        <div className="sermons__grid">
          {sermons.map((sermon) => (
            <div key={sermon.id} className="sermon-card">
              <div className="sermon-card__thumbnail">
                <div className="sermon-card__play">▶</div>
              </div>
              <div className="sermon-card__content">
                <span className="sermon-card__series">{sermon.series}</span>
                <h3 className="sermon-card__title">{sermon.title}</h3>
                <p className="sermon-card__speaker">{sermon.speaker}</p>
                <div className="sermon-card__meta">
                  <span>{sermon.date}</span>
                  <span>{sermon.duration}</span>
                </div>
                <div className="sermon-card__actions">
                  <button className="btn btn--small">Escuchar</button>
                  <button className="btn btn--small btn--outline">Descargar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="sermons__view-all">
          <button className="btn btn--secondary">Ver todas las prédicas</button>
        </div>
      </div>
    </section>
  );
}

export default Sermons;
