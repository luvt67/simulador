import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Trophy, Target, TrendingUp, AlertTriangle, ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { QUESTIONS as MOCK_QUESTIONS } from '../data/mockQuestions';
import '../results.css';

export default function ResultadosPage() {
  const { examId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Data passed from SimuladorPage via navigate state
  const answers = location.state?.answers || {};
  
  const [results, setResults] = useState(null);

  useEffect(() => {
    // Quick mock calc. In a real app we would have the exact correct answers.
    // For this demo, let's pretend option 'A' is sometimes correct, 'C' is sometimes correct, etc.
    // To make it look real, we'll generate a consistent mock score based on the answers length.
    
    let correct = 0;
    let incorrect = 0;
    let blank = 0;
    
    // UNSAAC typical scoring: +5 correct, -1 incorrect, 0 blank
    MOCK_QUESTIONS.forEach((q, idx) => {
      const userAns = answers[idx];
      if (!userAns) blank++;
      else if (['A', 'C', 'D'][idx % 3] === userAns) correct++; // arbitrary correct logic for demo
      else incorrect++;
    });

    const score = (correct * 5) - (incorrect * 1);
    const maxScore = MOCK_QUESTIONS.length * 5;
    const probability = Math.round((score / maxScore) * 100);
    
    setResults({
      correct, incorrect, blank, score, maxScore, probability
    });
  }, [answers]);

  if (!results) return <div className="hub-container" style={{paddingTop: '5rem'}}>Calculando resultados...</div>;

  const isApproved = results.probability >= 55;

  return (
    <div className="hub-container results-container">
      
      {/* Header back to Hub */}
      <div className="results-nav">
        <button className="icon-btn-text" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> Volver al Hub
        </button>
      </div>

      <div className="results-grid">
        {/* Main Trophy / Score Card */}
        <div className={`result-card glass-panel ${isApproved ? 'success-theme' : 'warning-theme'}`}>
          <div className="trophy-container">
            <Trophy size={64} className={`trophy-icon ${isApproved ? 'text-success' : 'text-warning'}`} />
            {/* Glowing effect behind trophy */}
            <div className={`trophy-glow ${isApproved ? 'glow-success' : 'glow-warning'}`}></div>
          </div>
          
          <h1 className="result-title">
            {isApproved ? '¡Buen Trabajo, casi lo tienes!' : 'Necesitas más entrenamiento'}
          </h1>
          <p className="result-subtitle">
            Has completado el Simulacro {examId === 'unsaac-ordinario' ? 'Ordinario 2026' : examId}
          </p>
          
          <div className="score-display">
            <span className="score-number">{results.score}</span>
            <span className="score-divider">/</span>
            <span className="score-max">{results.maxScore}</span>
            <div className="score-label">Puntos Totales</div>
          </div>
        </div>

        {/* Breakdown Stats */}
        <div className="stats-breakdown">
          
          <h2 className="hub-section-title">Análisis de Desempeño</h2>
          
          <div className="breakdown-cards">
            <div className="b-card glass-panel border-success">
              <CheckCircle2 size={24} className="text-success" />
              <div className="b-card-info">
                <span className="b-value">{results.correct}</span>
                <span className="b-label">Correctas (+5 pts)</span>
              </div>
            </div>

            <div className="b-card glass-panel border-danger">
              <XCircle size={24} className="text-danger" />
              <div className="b-card-info">
                <span className="b-value">{results.incorrect}</span>
                <span className="b-label">Incorrectas (-1 pt)</span>
              </div>
            </div>

            <div className="b-card glass-panel border-muted">
              <AlertTriangle size={24} className="text-muted" />
              <div className="b-card-info">
                <span className="b-value">{results.blank}</span>
                <span className="b-label">En Blanco (0 pts)</span>
              </div>
            </div>
          </div>

          <div className="area-analysis glass-panel">
            <h3>Rendimiento por Área (Simulado)</h3>
            <div className="area-bar-group">
              <div className="area-label">Matemáticas <span>65%</span></div>
              <div className="area-bar"><div className="area-fill bg-primary" style={{width: '65%'}}></div></div>
            </div>
            <div className="area-bar-group">
              <div className="area-label">Ciencias <span>40%</span></div>
              <div className="area-bar"><div className="area-fill bg-warning" style={{width: '40%'}}></div></div>
            </div>
            <div className="area-bar-group">
              <div className="area-label">Letras <span>85%</span></div>
              <div className="area-bar"><div className="area-fill bg-success" style={{width: '85%'}}></div></div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="results-actions">
            <button className="btn-action-glow w-full" style={{marginTop: '1.5rem'}}>
              Revisar Solucionario (Premium)
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
