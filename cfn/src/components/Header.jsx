function Header() {
  return (
    <header className="header">
      <div className="container header__container">
        <div className="header__logo">
          <img src="/logo.png" alt="CFN Logo" className="header__logo-img" />
          <div className="header__logo-text">
            <h1>CFN</h1>
            <p>Centro Familiar para las Naciones</p>
          </div>
        </div>
        
        <nav className="header__nav">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#ministerios">Ministerios</a>
          <a href="#eventos">Eventos</a>
          <a href="#predicas">Prédicas</a>
          <a href="#blog">Blog</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <button className="header__donate-btn">Ofrendar</button>
        
        <button className="header__mobile-toggle">☰</button>
      </div>
    </header>
  );
}

export default Header;
