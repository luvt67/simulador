import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Target, TrendingUp, Award, X, Clock, Settings2, BookOpen } from 'lucide-react';

export default function DashboardHome() {
  const navigate = useNavigate();
  const [userCareer, setUserCareer] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Settings State
  const [timerMode, setTimerMode] = useState('strict'); // strict, hidden, relaxed

  useEffect(() => {
    const saved = localStorage.getItem('userCareer');
    if (saved) {
      setUserCareer(JSON.parse(saved));
    }
  }, []);

  const handleOpenModal = (examId, examTitle, qCount, duration) => {
    setSelectedExam({ id: examId, title: examTitle, qCount, duration });
    setIsModalOpen(true);
  };

  const handleStartExam = () => {
    // Navigate with configuration state
    setIsModalOpen(false);
    navigate(`/simulador/${selectedExam.id}`, { state: { timerMode } });
  };

  return (
    <div className="hub-container">
      
      {/* Welcome Banner */}
      <section className="welcome-banner glass-panel">
        <div className="banner-content">
          <h1 className="banner-title">
            ¡Hola futuro {userCareer ? userCareer.name.replace('Ing.', 'Ingeniero') : 'Cachimbo'}! Tu vacante te espera.
          </h1>
          <p className="banner-subtitle">
            {userCareer 
              ? `Estás entrenando para alcanzar ${userCareer.target} pts. Sigue así y asegura tu ingreso.`
              : `Estás en el top 15% de usuarios activos esta semana. Sigue así y asegura tu ingreso a la UNSAAC.`}
          </p>
          <button className="btn-action-glow">Continuar Entrenamiento</button>
        </div>
        <div className="banner-art">
          {/* Decorative glowing orb */}
          <div className="glowing-orb"></div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="metrics-section">
        <h2 className="hub-section-title">Tu Rendimiento Predictivo</h2>
        <div className="metrics-grid">
          
          <div className="metric-card glass-panel">
            <div className="metric-header">
              <h3>Probabilidad de Ingreso</h3>
              <Target size={20} className="text-primary" />
            </div>
            {/* CSS Progress Ring */}
            <div className="progress-ring-container">
              <svg className="progress-ring" width="120" height="120">
                <circle className="ring-bg" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" r="52" cx="60" cy="60"/>
                <circle className="ring-value primary-ring" stroke="var(--color-primary)" strokeWidth="8" fill="transparent" r="52" cx="60" cy="60" strokeDasharray="326.72" strokeDashoffset="81.68"/>
              </svg>
              <div className="ring-text">75%</div>
            </div>
            <p className="metric-desc">
              {userCareer 
                ? `Probabilidad basada en tu meta de ${userCareer.target} pts.`
                : 'Basado en tus últimos 5 simulacros.'}
            </p>
          </div>

          <div className="metric-card glass-panel">
            <div className="metric-header">
              <h3>Puntaje Promedio</h3>
              <TrendingUp size={20} className="text-success" />
            </div>
            <div className="progress-ring-container">
              <svg className="progress-ring" width="120" height="120">
                <circle className="ring-bg" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" r="52" cx="60" cy="60"/>
                <circle className="ring-value success-ring" stroke="var(--color-success)" strokeWidth="8" fill="transparent" r="52" cx="60" cy="60" strokeDasharray="326.72" strokeDashoffset="130.68"/>
              </svg>
              <div className="ring-text">420</div>
            </div>
            <p className="metric-desc">
              {userCareer 
                ? `Objetivo actual: ${userCareer.target} pts.`
                : `Objetivo recomendado: 480 pts.`}
            </p>
          </div>

          <div className="metric-card glass-panel mission-card">
            <div className="metric-header">
              <h3>Siguiente Misión</h3>
              <Award size={20} className="text-warning" />
            </div>
            <div className="mission-content">
              <h4>Reforzar Álgebra</h4>
              <p>Tu precisión en aspas simples ha bajado un 12%. Te recomendamos un mini-test de 10 preguntas.</p>
              <button className="btn-outline-small mt-auto">Iniciar Mini-Test</button>
            </div>
          </div>

        </div>
      </section>

      {/* Netflix-style Exam Carousel */}
      <section className="exams-catalog">
        <h2 className="hub-section-title">Simulacros Disponibles</h2>
        <div className="exam-posters-container">
          
          <div className="exam-poster primary-poster" onClick={() => handleOpenModal('unsaac-ordinario', 'Examen Ordinario 2026', 80, '3 Horas')}>
            <div className="poster-overlay">
              <PlayCircle size={48} className="play-icon" />
            </div>
            <div className="poster-content">
              <span className="poster-badge">Nuevo</span>
              <h3 className="poster-title">Examen Ordinario 2026</h3>
              <p className="poster-info">80 Preguntas • 3 Horas</p>
            </div>
          </div>

          <div className="exam-poster cepru-poster" onClick={() => handleOpenModal('unsaac-cepru', 'Simulacro CEPRU Dirimencia', 60, '2 Horas')}>
            <div className="poster-overlay">
              <PlayCircle size={48} className="play-icon" />
            </div>
            <div className="poster-content">
              <h3 className="poster-title">Simulacro CEPRU Dirimencia</h3>
              <p className="poster-info">60 Preguntas • 2 Horas</p>
            </div>
          </div>

          <div className="exam-poster past-poster">
            <div className="poster-overlay">
              <span className="locked-text">Requiere Premium</span>
            </div>
            <div className="poster-content">
              <h3 className="poster-title">Examen UNSAAC 2025-II</h3>
              <p className="poster-info">Prueba Histórica Resuelta</p>
            </div>
          </div>

        </div>
      </section>

      {/* Pre-Exam Modal */}
      {isModalOpen && selectedExam && (
        <div className="modal-backdrop">
          <div className="modal-content glass-panel">
            
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <X size={24} />
            </button>

            <div className="modal-header">
              <div className="modal-icon-bg"><Target className="text-primary-light" size={28} /></div>
              <h2>Configuración Pre-Examen</h2>
            </div>
            
            <div className="exam-meta-info">
              <h3>{selectedExam.title}</h3>
              <div className="meta-tags">
                <span className="info-tag"><BookOpen size={16}/> {selectedExam.qCount} Preguntas</span>
                <span className="info-tag"><Clock size={16}/> {selectedExam.duration}</span>
                {userCareer && <span className="info-tag text-success"><Award size={16}/> Meta: {userCareer.target} pts</span>}
              </div>
            </div>

            <div className="exam-settings">
              <div className="settings-header">
                <Settings2 size={18} /> <span>Opciones de Simulación</span>
              </div>
              
              <div className="settings-options">
                <label className={`setting-card ${timerMode === 'strict' ? 'active' : ''}`}>
                  <input type="radio" name="timer" value="strict" checked={timerMode === 'strict'} onChange={() => setTimerMode('strict')} />
                  <div className="s-card-content">
                    <h4>Contra Reloj Estricto</h4>
                    <p>El examen finaliza automáticamente al agotarse el tiempo.</p>
                  </div>
                </label>
                
                <label className={`setting-card ${timerMode === 'hidden' ? 'active' : ''}`}>
                  <input type="radio" name="timer" value="hidden" checked={timerMode === 'hidden'} onChange={() => setTimerMode('hidden')} />
                  <div className="s-card-content">
                    <h4>Ocultar Temporizador</h4>
                    <p>Simulación sin estrés visual. El tiempo sigue corriendo en fondo.</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-outline-modal" onClick={() => setIsModalOpen(false)}>Cancelar</button>
              <button className="btn-primary-large" style={{flex: 1}} onClick={handleStartExam}>
                ¡Comenzar Prueba!
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
