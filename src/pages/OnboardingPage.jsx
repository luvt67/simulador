import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2, FlaskConical, Gavel, Cpu, BookOpen } from 'lucide-react';
import '../auth.css';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [area, setArea] = useState(null);
  const [career, setCareer] = useState(null);

  // Mock Areas
  const areas = [
    { id: 'A', name: 'Ciencias de la Salud', icon: <FlaskConical size={32} /> },
    { id: 'B', name: 'Ingenierías y Arq.', icon: <Cpu size={32} /> },
    { id: 'C', name: 'Ciencias Sociales', icon: <Gavel size={32} /> },
    { id: 'D', name: 'Educación y Human.', icon: <BookOpen size={32} /> }
  ];

  // Mock Careers with Meta Score Targets
  const mockCareers = {
    'A': [
      { id: 'medicina', name: 'Medicina Humana', target: 380 },
      { id: 'enfermeria', name: 'Enfermería', target: 250 },
      { id: 'odontologia', name: 'Odontología', target: 320 }
    ],
    'B': [
      { id: 'civil', name: 'Ingeniería Civil', target: 340 },
      { id: 'sistemas', name: 'Ing. de Sistemas', target: 310 },
      { id: 'arquitectura', name: 'Arquitectura', target: 330 }
    ],
    'C': [
      { id: 'derecho', name: 'Derecho', target: 345 },
      { id: 'economia', name: 'Economía', target: 280 }
    ],
    'D': [
      { id: 'educacion', name: 'Educación', target: 180 },
      { id: 'turismo', name: 'Turismo', target: 220 }
    ]
  };

  const handleNext = () => {
    if (step === 1 && area) setStep(2);
    else if (step === 2 && career) {
      // Find the career object to save its target
      const careerObj = mockCareers[area].find(c => c.id === career);
      
      // MOCK SAVE in localStorage: 
      localStorage.setItem('userCareer', JSON.stringify(careerObj));
      
      navigate('/dashboard');
    }
  };

  return (
    <div className="onboarding-layout">
      <nav className="onboarding-nav">
        <div className="onboarding-steps">
          <div className={`step-dot ${step >= 1 ? 'active' : ''}`}></div>
          <div className={`step-dot ${step >= 2 ? 'active' : ''}`}></div>
        </div>
      </nav>

      <div className="onboarding-content">
        
        {step === 1 && (
          <div className="step-container" style={{animation: 'fade-in 0.4s ease-out'}}>
            <h1 className="onboarding-title">¿A qué área postulas?</h1>
            <p className="onboarding-subtitle">Esto nos ayudará a configurar correctamente el banco de matemáticas y letras en tus simulacros.</p>
            
            <div className="selection-grid">
              {areas.map(a => (
                <div 
                  key={a.id} 
                  className={`select-card ${area === a.id ? 'selected' : ''}`}
                  onClick={() => setArea(a.id)}
                >
                  <div className="select-card-icon">{a.icon}</div>
                  <h3>Grupo {a.id}</h3>
                  <p>{a.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step-container" style={{animation: 'fade-in 0.4s ease-out'}}>
            <h1 className="onboarding-title">¿Cuál es tu carrera objetivo?</h1>
            <p className="onboarding-subtitle">El sistema calculará tus estadísticas y probabilidad de ingreso basándose en los puntos historia mínimos que pide esta escuela.</p>
            
            <div className="selection-grid">
              {mockCareers[area]?.map(c => (
                <div 
                  key={c.id} 
                  className={`select-card ${career === c.id ? 'selected' : ''}`}
                  onClick={() => setCareer(c.id)}
                  style={{padding: '1.5rem'}}
                >
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    {career === c.id && <CheckCircle2 size={32} className="text-success" style={{marginBottom: '0.5rem'}}/>}
                    <h3>{c.name}</h3>
                    <div className="career-meta">Aprox. {c.target} pts</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div style={{marginTop: '4rem', display: 'flex', gap: '1rem', width: '100%', maxWidth: '400px'}}>
          {step === 2 && (
            <button className="btn-outline" onClick={() => setStep(1)} style={{flex: 1}}>
              <ArrowLeft size={18} /> Atrás
            </button>
          )}
          <button 
            className="btn-auth" 
            style={{flex: 2}}
            disabled={(step === 1 && !area) || (step === 2 && !career)}
            onClick={handleNext}
          >
            {step === 1 ? 'Siguiente' : 'Finalizar y Entrar'} <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}
