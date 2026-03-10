import React from 'react';
import { Target, TrendingUp, Clock, BookOpen, AlertCircle, CheckCircle, ChevronRight } from 'lucide-react';
import '../estadisticas.css';

export default function EstadisticasPage() {
  
  // Mock Data for the charts and logs
  const MOCK_HISTORY = [
    { id: 4, date: 'Hoy', exam: 'Ordinario 2026', score: 420, max: 400, trend: 'up' }, // +20 compared to last
    { id: 3, date: 'Hace 3 días', exam: 'Ordinario 2025-II', score: 400, max: 400, trend: 'up' },
    { id: 2, date: 'Hace 1 semana', exam: 'Simulacro Especial', score: 380, max: 400, trend: 'down' },
    { id: 1, date: 'Hace 2 semanas', exam: 'Diagnóstico Inicial', score: 395, max: 400, trend: 'neutral' },
  ];

  return (
    <div className="hub-container stats-dashboard">
      
      <div className="stats-header">
        <h1 className="hub-section-title" style={{fontSize: '2rem', marginBottom: '0.5rem'}}>Tu Centro de Rendimiento</h1>
        <p className="text-muted">Analiza tu progreso histórico y descubre tus puntos clave de mejora hacia la vacante.</p>
      </div>

      {/* Global KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card glass-panel">
          <div className="kpi-icon"><TrendingUp size={24} className="text-primary" /></div>
          <div className="kpi-data">
            <span className="kpi-value">420 <span className="text-muted text-sm" style={{fontSize:'0.9rem'}}>/400 meta</span></span>
            <span className="kpi-label">Puntaje Máximo Alcanzado</span>
          </div>
        </div>

        <div className="kpi-card glass-panel">
          <div className="kpi-icon"><Target size={24} className="text-success" /></div>
          <div className="kpi-data">
            <span className="kpi-value">75%</span>
            <span className="kpi-label">Precisión Promedio Global</span>
          </div>
        </div>

        <div className="kpi-card glass-panel">
          <div className="kpi-icon"><BookOpen size={24} className="text-accent" /></div>
          <div className="kpi-data">
            <span className="kpi-value">4</span>
            <span className="kpi-label">Simulacros Rendidos</span>
          </div>
        </div>

        <div className="kpi-card glass-panel">
          <div className="kpi-icon"><Clock size={24} className="text-warning" /></div>
          <div className="kpi-data">
            <span className="kpi-value">10h 45m</span>
            <span className="kpi-label">Tiempo Total en Evaluaciones</span>
          </div>
        </div>
      </div>

      <div className="stats-main-content">
        
        {/* Left Column: Chart & Diagnosis */}
        <div className="stats-left-col">
          
          {/* Mock Evolutionary Chart using CSS Flex */}
          <div className="chart-card glass-panel">
            <h3 className="card-title">Evolución de Puntaje</h3>
            
            <div className="mock-chart-container">
              {/* Y Axis Guides */}
              <div className="chart-guides">
                <span>450</span>
                <span>400</span>
                <span>350</span>
                <span>300</span>
              </div>
              
              {/* Chart Bars */}
              <div className="chart-bars">
                <div className="chart-column">
                  <div className="bar-wrapper"><div className="bar fill-neutral" style={{height: '60%'}}></div></div>
                  <span className="bar-label">S1</span>
                </div>
                <div className="chart-column">
                  <div className="bar-wrapper"><div className="bar fill-danger" style={{height: '45%'}}></div></div>
                  <span className="bar-label">S2</span>
                </div>
                <div className="chart-column">
                  <div className="bar-wrapper"><div className="bar fill-warning" style={{height: '70%'}}></div></div>
                  <span className="bar-label">S3</span>
                </div>
                <div className="chart-column">
                  <div className="bar-wrapper"><div className="bar fill-success" style={{height: '85%'}}></div></div>
                  <span className="bar-label">Hoy</span>
                </div>
              </div>
            </div>
            
          </div>

          {/* Diagnostic Cards */}
          <div className="diagnosis-grid">
            <div className="diag-card glass-panel border-top-success">
              <div className="diag-header">
                <CheckCircle size={20} className="text-success" />
                <h4>Mayor Fortaleza</h4>
              </div>
              <div className="diag-body">
                <div className="topic-name">Geometría</div>
                <div className="topic-stat text-success">85% Acierto</div>
                <p>Estás dominando este curso. Mantén el ritmo con repaso ligero.</p>
              </div>
            </div>

            <div className="diag-card glass-panel border-top-danger">
              <div className="diag-header">
                <AlertCircle size={20} className="text-danger" />
                <h4>Punto Crítico</h4>
              </div>
              <div className="diag-body">
                <div className="topic-name">Física Dinámica</div>
                <div className="topic-stat text-danger">20% Acierto</div>
                <p>Has fallado las últimas 5 preguntas de este tema. Urge repaso teórico.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: History Log */}
        <div className="stats-right-col">
          <div className="history-card glass-panel">
            <div className="card-header-flex">
              <h3 className="card-title" style={{marginBottom: 0}}>Historial de Intentos</h3>
              <button className="text-btn">Ver Todos</button>
            </div>
            
            <div className="history-list">
              {MOCK_HISTORY.map((item) => (
                <div key={item.id} className="history-item">
                  <div className="hi-info">
                    <div className="hi-exam">{item.exam}</div>
                    <div className="hi-date">{item.date}</div>
                  </div>
                  <div className="hi-score-box">
                    <div className={`hi-score ${item.trend === 'up' ? 'text-success' : item.trend === 'down' ? 'text-danger' : 'text-muted'}`}>
                      {item.score} pts
                    </div>
                    <button className="hi-action">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>

      </div>

    </div>
  );
}
