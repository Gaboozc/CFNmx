function Blog() {
  const posts = [
    {
      id: 1,
      category: "Familia",
      title: "5 claves para fortalecer la comunicación familiar",
      excerpt: "Descubre herramientas prácticas para mejorar la comunicación en tu hogar.",
      date: "1 Febrero 2026",
      readTime: "5 min"
    },
    {
      id: 2,
      category: "Fe",
      title: "Cómo mantener tu vida devocional en tiempos ocupados",
      excerpt: "Consejos prácticos para no descuidar tu tiempo con Dios.",
      date: "28 Enero 2026",
      readTime: "4 min"
    },
    {
      id: 3,
      category: "Comunidad",
      title: "El impacto de servir a los demás",
      excerpt: "Historias de cómo el servicio transforma vidas.",
      date: "25 Enero 2026",
      readTime: "6 min"
    }
  ];

  return (
    <section className="blog">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Blog y Recursos</h2>
          <p className="section-description">
            Artículos y recursos para tu crecimiento espiritual
          </p>
        </div>
        
        <div className="blog__grid">
          {posts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-card__image"></div>
              <div className="blog-card__content">
                <span className="blog-card__category">{post.category}</span>
                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__meta">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime} lectura</span>
                </div>
                <a href="#" className="blog-card__link">Leer más →</a>
              </div>
            </article>
          ))}
        </div>
        
        <div className="blog__view-all">
          <button className="btn btn--secondary">Ver todos los artículos</button>
        </div>
      </div>
    </section>
  );
}

export default Blog;
