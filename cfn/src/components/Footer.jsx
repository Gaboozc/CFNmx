function Footer() {
  const quickLinks = [
    "Inicio",
    "Nosotros",
    "Ministerios",
    "Eventos",
    "Prédicas",
    "Blog",
    "Contacto"
  ];

  return (
    <footer className="footer">
      <div className="container footer__content">
        <div>
          <div className="logo logo--light">
            <span>CFN</span>
            <small>Centro Familiar para las Naciones</small>
          </div>
          <p>
            Una comunidad dedicada a fortalecer familias y transformar vidas a través de la fe, el amor y el servicio.
          </p>
        </div>
        <div className="footer__links">
          <div>
            <h4>Enlaces Rápidos</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Ministerios</h4>
            <ul>
              <li><a href="#">Ministerio Familiar</a></li>
              <li><a href="#">Ministerio Infantil</a></li>
              <li><a href="#">Ministerio Juvenil</a></li>
              <li><a href="#">Adoración</a></li>
              <li><a href="#">Misiones</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul className="footer__contact">
              <li>📍 Calle Principal #123<br />Ciudad de México</li>
              <li>📞 +52 (55) 1234-5678</li>
              <li>📧 contacto@cfn.org.mx</li>
            </ul>
            <button className="btn btn--primary btn--small">Ofrendar</button>
          </div>
        </div>
      </div>
      
      <div className="footer__bottom">
        <div className="container">
          <p>&copy; 2026 Centro Familiar para las Naciones. Todos los derechos reservados.</p>
          <div className="footer__legal">
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
