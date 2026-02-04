function Hero() {
  return (
    <section className="hero">
      <div className="hero__slider">
        <div className="hero__slide hero__slide--active">
          <div className="hero__overlay"></div>
          <div className="container hero__content">
            <h2 className="hero__title">Bienvenidos a nuestra comunidad</h2>
            <p className="hero__subtitle">Un lugar donde las familias encuentran propósito y esperanza</p>
            <div className="hero__buttons">
              <button className="btn btn--primary">Conoce más</button>
              <button className="btn btn--secondary">Ver horarios</button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero__indicators">
        <span className="hero__indicator hero__indicator--active"></span>
        <span className="hero__indicator"></span>
        <span className="hero__indicator"></span>
      </div>
    </section>
  );
}

export default Hero;
