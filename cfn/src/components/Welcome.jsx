function Welcome() {
  return (
    <section className="welcome">
      <div className="container">
        <div className="welcome__grid">
          <div className="welcome__text">
            <h2 className="section-title">Bienvenido a CFN</h2>
            <h3 className="section-subtitle">Centro Familiar para las Naciones</h3>
            <p className="welcome__description">
              Somos una comunidad dedicada a fortalecer familias y transformar vidas 
              a través de la fe, el amor y el servicio. Nuestro compromiso es crear 
              un espacio donde cada persona pueda encontrar su propósito y crecer 
              espiritualmente en un ambiente de apoyo y compañerismo.
            </p>
            <p className="welcome__description">
              Desde nuestro inicio, hemos trabajado para ser un faro de esperanza 
              en la comunidad, ofreciendo programas y actividades que impactan 
              positivamente a personas de todas las edades.
            </p>
            <button className="btn btn--primary">Conoce nuestra historia</button>
          </div>
          
          <div className="welcome__media">
            <div className="welcome__image-container">
              <div className="welcome__image welcome__image--main"></div>
              <div className="welcome__stats">
                <div className="stat-card">
                  <h4>25+</h4>
                  <p>Años de servicio</p>
                </div>
                <div className="stat-card">
                  <h4>5000+</h4>
                  <p>Familias impactadas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
