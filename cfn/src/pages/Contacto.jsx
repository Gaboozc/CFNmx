import React, { useState } from "react";

function Contacto() {
  const [formData, setFormData] = useState({
    name: '',
    lastname: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí irá la lógica de envío cuando CFN proporcione el endpoint
    console.log('Formulario enviado:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', lastname: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section__header">
          <h2>Contáctanos</h2>
          <p>Nos Encantaría Conocerte - ¿Tienes preguntas? ¿Quieres visitarnos? Estamos aquí para ti. Ponte en contacto y sé parte de nuestra familia.</p>
        </div>
        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__detail">
              <div className="contact__detail-icon">📍</div> 
              <div>
                <h4>Ubicación</h4>
                <p>
                  <a 
                    href="https://maps.google.com/?q=20+de+Noviembre+50,+Coacalco,+55718"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'underline' }}
                  >
                    20 de Noviembre 50, Coacalco, 55718<br />
                    San Francisco Coacalco, Méx.
                  </a>
                </p>
              </div>
            </div>
            
            <div className="contact__detail">
              <div className="contact__detail-icon">📞</div>
              <div>
                <h4>Teléfono</h4>
                <p>
                  <a href="tel:+525648283983" style={{ color: 'inherit', textDecoration: 'underline' }}>
                    +52 56 4828 3983
                  </a>
                </p>
              </div>
            </div>
            
            <div className="contact__detail">
              <div className="contact__detail-icon">📧</div>
              <div>
                <h4>Email</h4>
                <p>
                  <a href="mailto:contacto@cfn.org.mx" style={{ color: 'inherit', textDecoration: 'underline' }}>
                    contacto@cfn.org.mx
                  </a>
                </p>
              </div>
            </div>
            
            <div className="contact__detail">
              <div className="contact__detail-icon">📱</div>
              <div>
                <h4>Síguenos en Redes</h4>
                <p>
                  <a href="https://facebook.com/cfnac" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Facebook: /cfnac</a><br />
                  <a href="https://instagram.com/cfn_coacalco" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Instagram: /cfn_coacalco</a><br />
                  <a href="https://tiktok.com/@cfn_coacalco" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Tik tok: /cfn_coacalco</a><br />
                  <a href="https://youtube.com/@cfncomunicaciones" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Youtube: cfncomunicaciones</a><br />
                  <a href="https://open.spotify.com/user/cfnpredicaciones" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Spotify: CFN predicaciones</a>
                </p>
              </div>
            </div>
          </div>
          
          <div className="contact__form-container">
            <form className="contact__form" onSubmit={handleSubmit}>
              <h3>Envíanos un mensaje</h3>
              
              {submitted && (
                <div style={{ 
                  background: '#4caf50', 
                  color: 'white', 
                  padding: '1rem', 
                  borderRadius: '8px', 
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  ✓ Mensaje enviado con éxito
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="name">Nombre *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Tu nombre" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="given-name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="lastname">Apellido</label>
                <input 
                  type="text" 
                  id="lastname" 
                  name="lastname" 
                  placeholder="Tu apellido" 
                  value={formData.lastname}
                  onChange={handleChange}
                  autoComplete="family-name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="tu@email.com" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  inputMode="email"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Teléfono</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  placeholder="+52 55 1234 5678" 
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  inputMode="tel"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Mensaje *</label>
                <textarea 
                  id="message" 
                  name="message" 
                  placeholder="¿Cómo podemos ayudarte?" 
                  rows="4" 
                  required
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn--primary btn--full">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacto;
