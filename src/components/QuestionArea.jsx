import React from 'react';
import { BookOpen } from 'lucide-react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

const QuestionArea = ({ question, selectedOption, onSelectOption, children }) => {
  if (!question) return null;

  // Helper function to render text that might contain markdown-like inline math: $...$
  const renderTextWithMath = (text) => {
    if (!text) return null;
    const parts = text.split(/(\$.*?\$)/g);
    return parts.map((part, index) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        const mathContent = part.substring(1, part.length - 1);
        return <InlineMath key={index} math={mathContent} />;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="question-card glass-panel">
      <div className="question-meta">
        <div className="meta-badge">
          <BookOpen size={16} />
          <span>{question.subject}</span>
        </div>
        <span className="meta-topic">{question.topic}</span>
      </div>

      <div className="question-content" style={{ marginBottom: '3.5rem' }}>
        <h2 className="question-text" style={{ marginBottom: question.math || question.image ? '1.5rem' : '0' }}>
          <span style={{ color: 'var(--color-primary-light)', marginRight: '8px' }}>{question.id}.</span> 
          {renderTextWithMath(question.text)}
        </h2>

        {question.math && (
          <div className="question-math-block" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'flex', justifyContent: 'center', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)' }}>
            <BlockMath math={question.math} />
          </div>
        )}

        {question.image && (
          <div className="question-image-block" style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <img 
              src={question.image} 
              alt="Diagrama de la pregunta" 
              style={{ maxWidth: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }} 
            />
          </div>
        )}
      </div>

      <div className="options-list">
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt.key;
          return (
            <button
              key={opt.key}
              className={`option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectOption(question.id, opt.key)}
            >
              <div className="option-letter">{opt.key}</div>
              <span style={{ fontSize: opt.isMath ? '1.25rem' : '1.15rem' }}>
                {opt.isMath ? <InlineMath math={opt.text} /> : renderTextWithMath(opt.text)}
              </span>
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
};

export default QuestionArea;
