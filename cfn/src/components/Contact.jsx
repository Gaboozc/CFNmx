function Contact() {
  return (
    <section className="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <h2 className="section-title">Contáctanos</h2>
            <p className="contact__description">
              Estamos aquí para servirte. No dudes en contactarnos para cualquier consulta o si deseas más información.
            </p>
            
            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-icon">📍</div> 
                <div>
                  <h4>Dirección</h4>
                  <p>Calle Principal #123<br />Colonia Centro<br />Ciudad de México, CP 12345</p>
                </div>
              </div>
              
              <div className="contact__detail">
                <div className="contact__detail-icon">📞</div>
                <div>
                  <h4>Teléfono</h4>
                  <p>+52 (55) 1234-5678<br />+52 (55) 8765-4321</p>
                </div>
              </div>
              
              <div className="contact__detail">
                <div className="contact__detail-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>contacto@cfn.org.mx<br />info@cfn.org.mx</p>
                </div>
              </div>
              
              <div className="contact__detail">
                <div className="contact__detail-icon">🕐</div>
                <div>
                  <h4>Horario de Oficina</h4>
                  <p>Lunes a Viernes: 9:00 AM - 6:00 PM<br />Sábado: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact__form-container">
            <form className="contact__form">
              <h3>Envíanos un mensaje</h3>
              
              <div className="form-group">
                <label htmlFor="name">Nombre completo</label>
                <input type="text" id="name" name="name" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input type="email" id="email" name="email" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Teléfono</label>
                <input type="tel" id="phone" name="phone" />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Asunto</label>
                <select id="subject" name="subject">
                  <option>Información general</option>
                  <option>Oración</option>
                  <option>Voluntariado</option>
                  <option>Otro</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Mensaje</label>
                <textarea id="message" name="message" rows="4" required></textarea>
              </div>
              
              <button type="submit" className="btn btn--primary btn--full">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
        
        <div className="contact__map">
          <div className="map-placeholder">
            [Mapa de Google Maps]
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
