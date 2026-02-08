import React from "react";

function Recursos() {
  const resources = [
    {
      title: "YouTube",
      description: "Mensajes, predicaciones y contenido semanal para fortalecer tu fe.",
      embedUrl: "https://www.youtube.com/embed?listType=user&list=cfncomunicaciones",
      linkUrl: "https://youtube.com/@cfncomunicaciones",
      cta: "Ver en YouTube"
    },
    {
      title: "Spotify",
      description: "Escucha las predicaciones y series completas desde cualquier lugar.",
      embedUrl: "https://open.spotify.com/embed/user/cfnpredicaciones",
      linkUrl: "https://open.spotify.com/user/cfnpredicaciones",
      cta: "Escuchar en Spotify"
    }
  ];

  return (
    <section className="section" id="recursos">
      <div className="container">
        <div className="section__header">
          <span className="eyebrow">Recursos</span>
          <h2>Contenido para tu semana</h2>
          <p>Accede a nuestros mensajes y playlists con el mismo estilo visual de la casa.</p>
        </div>
        <div className="grid grid--2">
          {resources.map((resource) => (
            <article key={resource.title} className="card card--shadow resource-card">
              <div className="media-embed">
                <iframe
                  src={resource.embedUrl}
                  title={`Reproductor ${resource.title}`}
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                ></iframe>
              </div>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <div className="media-actions">
                <a
                  href={resource.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  {resource.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Recursos;
