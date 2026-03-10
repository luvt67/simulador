import React from 'react';

const Sidebar = ({ questions, currentQuestionId, answers, reviewStatus, onNavigate }) => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Navegación del Examen</h2>
      </div>
      
      <div className="grid-questions">
        {questions.map((q) => {
          const isCurrent = q.id === currentQuestionId;
          const isAnswered = !!answers[q.id];
          const isReview = reviewStatus[q.id];
          
          let btnClass = "grid-btn";
          if (isCurrent) btnClass += " current";
          if (isReview) btnClass += " review";
          else if (isAnswered) btnClass += " answered";

          return (
            <button
              key={q.id}
              className={btnClass}
              onClick={() => onNavigate(q.id)}
              aria-label={`Ir a la pregunta ${q.id}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
