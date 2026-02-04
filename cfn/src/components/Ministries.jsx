function Ministries() {
  const ministries = [
    {
      id: 1,
      icon: "👨‍👩‍👧‍👦",
      title: "Ministerio Familiar",
      description: "Fortaleciendo los lazos familiares a través de talleres, consejería y actividades que promueven la unidad y el crecimiento conjunto."
    },
    {
      id: 2,
      icon: "👶",
      title: "Ministerio Infantil",
      description: "Educación bíblica y actividades recreativas diseñadas para que los niños conozcan y crezcan en su fe de manera divertida."
    },
    {
      id: 3,
      icon: "🙋‍♂️",
      title: "Ministerio Juvenil",
      description: "Espacio para que los jóvenes encuentren identidad, propósito y comunidad mientras desarrollan su liderazgo."
    },
    {
      id: 4,
      icon: "🎵",
      title: "Ministerio de Adoración",
      description: "Expresión de fe a través de la música y el arte, creando experiencias de adoración significativas."
    },
    {
      id: 5,
      icon: "🤝",
      title: "Ministerio de Misiones",
      description: "Llevando esperanza y ayuda práctica a comunidades necesitadas locales e internacionales."
    },
    {
      id: 6,
      icon: "👥",
      title: "Grupos Pequeños",
      description: "Espacios íntimos de comunión donde se construyen amistades profundas y se comparte la vida."
    }
  ];

  return (
    <section className="ministries">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nuestros Ministerios</h2>
          <p className="section-description">
            Cada ministerio está diseñado para servir y apoyar a nuestra comunidad en diferentes etapas de la vida
          </p>
        </div>
        
        <div className="ministries__grid">
          {ministries.map((ministry) => (
            <div key={ministry.id} className="ministry-card">
              <div className="ministry-card__icon">{ministry.icon}</div>
              <h3 className="ministry-card__title">{ministry.title}</h3>
              <p className="ministry-card__description">{ministry.description}</p>
              <a href="#" className="ministry-card__link">Conoce más →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ministries;
