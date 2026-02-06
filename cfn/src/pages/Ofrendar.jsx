import React, { useState } from "react";

function Ofrendar() {
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  return (
    <section className="section section--accent offering-section">
      <div className="container offering">
        <div className="offering__header">
          <div className="offering__icon">❤️</div>
          <h2>Ofrenda en el Reino</h2>
          <p>Tu generosidad permite que más vidas sean transformadas, familias restauradas y comunidades impactadas con el amor de Cristo.</p>
        </div>

        <div className="offering__callout">
          <h3>Haz la diferencia hoy</h3>
          <p>Cada ofrenda, sin importar el monto, ayuda a expandir el Reino y transformar vidas en nuestra comunidad y más allá.</p>
          <ul className="offering__list">
            <li><span className="offering__check">✓</span>Sostenimiento del ministerio y sus programas</li>
            <li><span className="offering__check">✓</span>Apoyo a familias y comunidad local</li>
            <li><span className="offering__check">✓</span>Misiones y alcance evangelístico</li>
          </ul>
        </div>

        <div className="offering__transfer">
          <div className="offering__transfer-header">
            <div className="offering__transfer-icon">🏦</div>
            <h3>Transferencia Bancaria</h3>
            <p>Datos para realizar tu ofrenda</p>
          </div>

          <div className="offering__details">
            <div className="offering__detail">
              <span>Banco</span>
              <strong>BBVA Bancomer</strong>
            </div>
            <div className="offering__detail">
              <span>Cliente / Beneficiario</span>
              <strong>Iglesia Cristiana Evangélica Centro Familiar para las Naciones</strong>
            </div>
            <div className="offering__detail-grid">
              <div className="offering__detail">
                <span>Cuenta CLABE</span>
                <div className="offering__detail-value">
                  <strong>012 180 00123431649 3</strong>
                  <button 
                    type="button" 
                    className="offering__copy" 
                    onClick={() => copyToClipboard('012180001234316493', 'clabe')}
                    aria-label="Copiar CLABE"
                    title={copiedField === 'clabe' ? '¡Copiado!' : 'Copiar CLABE'}
                  >
                    {copiedField === 'clabe' ? '✓' : '📋'}
                  </button>
                </div>
              </div>
              <div className="offering__detail">
                <span>Número de Cuenta</span>
                <div className="offering__detail-value">
                  <strong>012 343 1649</strong>
                  <button 
                    type="button" 
                    className="offering__copy" 
                    onClick={() => copyToClipboard('0123431649', 'cuenta')}
                    aria-label="Copiar número de cuenta"
                    title={copiedField === 'cuenta' ? '¡Copiado!' : 'Copiar número de cuenta'}
                  >
                    {copiedField === 'cuenta' ? '✓' : '📋'}
                  </button>
                </div>
              </div>
            </div>
            <div className="offering__detail">
              <span>Concepto</span>
              <strong>Diezmo u Ofrenda</strong>
            </div>
            <p className="offering__note">Somos una organización registrada sin fines de lucro.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Ofrendar;
