import React from "react";

function Conecta() {
  const socials = [
    {
      name: "Facebook",
      handle: "/cfnac",
      url: "https://facebook.com/cfnac",
      icon: "📘"
    },
    {
      name: "Instagram",
      handle: "/cfn_coacalco",
      url: "https://instagram.com/cfn_coacalco",
      icon: "📸"
    },
    {
      name: "TikTok",
      handle: "/cfn_coacalco",
      url: "https://tiktok.com/@cfn_coacalco",
      icon: "🎵"
    }
  ];

  return (
    <section className="section section--light" id="conecta">
      <div className="container">
        <div className="section__header">
          <span className="eyebrow">Conecta</span>
          <h2>Siguenos en redes</h2>
          <p>Comparte, comenta y mantente cerca de la comunidad CFN durante la semana.</p>
        </div>
        <div className="grid grid--3">
          {socials.map((social) => (
            <article key={social.name} className="card card--shadow social-card">
              <div className="social-card__icon">{social.icon}</div>
              <h3>{social.name}</h3>
              <p>{social.handle}</p>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                Abrir {social.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Conecta;
