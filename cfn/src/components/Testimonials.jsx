function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Ana Martínez",
      role: "Miembro desde 2020",
      text: "Encontré una familia espiritual que me apoyó en los momentos más difíciles. Este lugar transformó mi vida y la de mis hijos.",
      image: "👩"
    },
    {
      id: 2,
      name: "Carlos y Laura",
      role: "Matrimonio",
      text: "Llegamos con un matrimonio en crisis y encontramos esperanza. Hoy somos líderes de matrimonios ayudando a otras parejas.",
      image: "👫"
    },
    {
      id: 3,
      name: "Roberto Sánchez",
      role: "Voluntario",
      text: "Servir en los diferentes ministerios me ha permitido descubrir mis dones y usarlos para impactar a mi comunidad.",
      image: "👨"
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Historias que Inspiran</h2>
          <p className="section-description">
            Conoce cómo Dios está transformando vidas en nuestra comunidad
          </p>
        </div>
        
        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-card__quote">"</div>
              <p className="testimonial-card__text">{testimonial.text}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{testimonial.image}</div>
                <div>
                  <h4 className="testimonial-card__name">{testimonial.name}</h4>
                  <p className="testimonial-card__role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
