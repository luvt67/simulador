import React from 'react';
import { ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';

const NavigationControls = ({ 
  onPrevious, 
  onNext, 
  onReview, 
  isFirst, 
  isLast, 
  isReview 
}) => {
  return (
    <div className="navigation-controls">
      <button 
        className="btn-nav" 
        onClick={onPrevious} 
        disabled={isFirst}
      >
        <ChevronLeft size={20} />
        Anterior
      </button>

      <button 
        className={`btn-review ${isReview ? 'active' : ''}`} 
        onClick={onReview}
      >
        <Bookmark size={20} />
        {isReview ? 'Marcada para revisión' : 'Marcar para revisión'}
      </button>

      <button 
        className="btn-nav primary" 
        onClick={onNext} 
        disabled={isLast}
      >
        Siguiente
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default NavigationControls;
