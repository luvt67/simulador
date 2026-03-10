import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Zap, Brain, Target, ArrowRight } from 'lucide-react';
import '../landing.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('hero');
  const layoutRef = useRef(null);

  const handleCTA = () => {
    navigate('/login');
  };

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const layout = layoutRef.current;
      if (!layout) return;

      const sections = ['hero', 'features', 'pricing'];
      let currentSection = 'hero';
      
      // Calculate which section is most visible
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is near the top of the screen (with offset)
          if (rect.top <= 200) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    const layout = layoutRef.current;
    if (layout) {
      layout.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (layout) {
        layout.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="landing-layout" ref={layoutRef}>
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="nav-brand">UNSAAC Simulator</div>
        <div className="nav-links">
          <a href="#hero" className={activeSection === 'hero' ? 'active' : ''} onClick={(e) => scrollToSection(e, 'hero')}>Inicio</a>
          <a href="#features" className={activeSection === 'features' ? 'active' : ''} onClick={(e) => scrollToSection(e, 'features')}>Beneficios</a>
          <a href="#pricing" className={activeSection === 'pricing' ? 'active' : ''} onClick={(e) => scrollToSection(e, 'pricing')}>Planes</a>
          <button className="btn-login" onClick={handleCTA}>Iniciar Sesión</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero" className="hero-section">
        <div className="hero-content">
          <div className="badge-new">Actualizado para el proceso 2026</div>
          <h1 className="hero-title">
            Tu Vacante a la UNSAAC <br/>
            <span className="text-gradient">Empieza Aquí</span>
          </h1>
          <p className="hero-subtitle">
            El simulador inmersivo diseñado para replicar la presión y el nivel del examen de admisión real. 
            Mide tu tiempo, practica con preguntas oficiales y asegura tu ingreso.
          </p>
          <div className="hero-actions">
            <button className="btn-primary-large" onClick={handleCTA}>
              Probar Gratis <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        {/* Mock Graphic / Interface preview */}
        <div className="hero-visual">
          <div className="glass-mockup">
            <div className="mockup-header">
              <div className="dots"><span></span><span></span><span></span></div>
              <div className="timer-mockup">02:45:12</div>
            </div>
            <div className="mockup-body">
              <div className="skeleton-line"></div>
              <div className="skeleton-line short"></div>
              <div className="skeleton-option">A</div>
              <div className="skeleton-option selected">B</div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="features-section">
        <h2 className="section-title-center">Por qué somos la mejor opción</h2>
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Brain size={32} /></div>
            <h3>Banco de Preguntas Real</h3>
            <p>Preguntas extraídas y analizadas de los últimos 10 años del prospecto oficial.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Target size={32} /></div>
            <h3>Entorno Inmersivo</h3>
            <p>Interfaz sin distracciones (Dark Mode) que simula el estrés del examen real.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon"><Zap size={32} /></div>
            <h3>Resultados al Instante</h3>
            <p>Métricas de tiempo por pregunta y áreas donde necesitas mejorar antes del gran día.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <h2 className="section-title-center">Elige tu Plan de Estudio</h2>
        <div className="pricing-grid">
          
          <div className="pricing-card glass-panel">
            <h3 className="plan-name">Básico</h3>
            <div className="plan-price">Gratis</div>
            <p className="plan-desc">Perfecto para conocer la plataforma.</p>
            <ul className="plan-features">
              <li><CheckCircle size={18}/> 1 Simulacro completo al mes</li>
              <li><CheckCircle size={18}/> Preguntas de exámenes pasados</li>
              <li className="disabled"><CheckCircle size={18}/> Estadísticas detalladas</li>
              <li className="disabled"><CheckCircle size={18}/> Soporte prioritario</li>
            </ul>
            <button className="btn-outline" onClick={handleCTA}>Comenzar Pruebas</button>
          </div>

          <div className="pricing-card glass-panel popular">
            <div className="popular-badge">Más Elegido</div>
            <h3 className="plan-name">Premium</h3>
            <div className="plan-price">S/ 49<span>/mes</span></div>
            <p className="plan-desc">Entrenamiento intensivo sin límites.</p>
            <ul className="plan-features">
              <li><CheckCircle size={18}/> Simulacros ilimitados</li>
              <li><CheckCircle size={18}/> Banco de preguntas actualizado (Matemáticas, KaTeX)</li>
              <li><CheckCircle size={18}/> Dashboard de progreso predictivo</li>
              <li><CheckCircle size={18}/> Explicación paso a paso de cada ejercicio</li>
            </ul>
            <button className="btn-primary-large" style={{width: '100%'}} onClick={handleCTA}>
              Obtener Premium
            </button>
          </div>

        </div>
      </section>
      
      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="nav-brand">UNSAAC Simulator</div>
          <p>© 2026 Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
