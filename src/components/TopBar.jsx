import React, { useState, useEffect } from 'react';
import { Clock, EyeOff } from 'lucide-react';

const TopBar = ({ currentQuestion, totalQuestions, onFinish, timerMode }) => {
  // 3 horas = 10800 segundos
  const [timeLeft, setTimeLeft] = useState(10800);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isWarning = timeLeft <= 900; // Últimos 15 minutos en rojo

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <h1 className="topbar-title">Simulador UNSAAC 2026</h1>
        <span className="topbar-subtitle">Examen de Admisión Ordinario</span>
      </div>
      
      <div className="topbar-center">
        <div className="progress-indicator">
          Pregunta {currentQuestion} de {totalQuestions}
        </div>
        
        <div className={`timer ${isWarning && timerMode === 'strict' ? 'warning' : ''}`} style={timerMode === 'hidden' ? {opacity: 0.5} : {}}>
          {timerMode === 'hidden' ? <EyeOff size={24} /> : <Clock size={24} />}
          <span>{timerMode === 'hidden' ? 'Oculto' : formatTime(timeLeft)}</span>
        </div>
        
        <button onClick={onFinish} className="btn-finish">
          Finalizar Examen
        </button>
      </div>
    </header>
  );
};

export default TopBar;
