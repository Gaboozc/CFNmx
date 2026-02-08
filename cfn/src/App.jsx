import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Link, useLocation, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Ministerios from "./pages/Ministerios";
import Eventos from "./pages/Eventos";
import Recursos from "./pages/Recursos";
import Conecta from "./pages/Conecta";
import Contacto from "./pages/Contacto";

const quickLinks = [
  { name: "Inicio", path: "/home" },
  { name: "Ministerios", path: "/ministerios" },
  { name: "Eventos", path: "/eventos" },
  { name: "Recursos", path: "/recursos" },
  { name: "Conecta", path: "/conecta" }
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="back-to-top"
          aria-label="Volver arriba"
          title="Volver arriba"
        >
          ↑
        </button>
      )}
    </>
  );
}

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="page">
      <nav className="nav">
        <div className="container nav__content">
          <Link to="/home" className="logo" onClick={closeMenu}>
            <span>LogoCFN Coacalco</span>
            <small>Centro Familiar Para las Naciones</small>
            <small>Coacalco</small>
          </Link>
          
          <button 
            className="nav__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú de navegación"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
            {quickLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {menuOpen && <div className="nav__overlay" onClick={closeMenu}></div>}

      <main>
        {children}
      </main>

      <footer className="footer">
        <div className="container footer__content">
          <div className="footer__main">
            <div className="footer__logo">
              <span>CFN</span>
              <small>Centro Familiar para las Naciones</small>
            </div>
            <p>
              Una familia con propósito, transformando vidas y edificando comunidad a través del amor de Cristo.
            </p>
          </div>
          <div className="footer__info">
            <div className="footer__section">
              <p><strong>Ubicación</strong></p>
              <p>
                <a 
                  href="https://maps.google.com/?q=20+de+Noviembre+50,+Coacalco,+55718"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit' }}
                >
                  20 de Noviembre 50, Coacalco, 55718<br />San Francisco Coacalco, Méx.
                </a>
              </p>
            </div>
            <div className="footer__section">
              <p><strong>Contacto</strong></p>
              <p>
                <a href="tel:+525648283983" style={{ color: 'inherit' }}>+52 56 4828 3983</a><br />
                <a href="mailto:contacto@cfn.org.mx" style={{ color: 'inherit' }}>contacto@cfn.org.mx</a>
              </p>
            </div>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>&copy; 2026 Centro Familiar para las Naciones Coacalco. Todos los derechos reservados.</p>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/ministerios" element={<Ministerios />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/recursos" element={<Recursos />} />
          <Route path="/conecta" element={<Conecta />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
