import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { QUESTIONS as MOCK_QUESTIONS } from '../data/mockQuestions';
import TopBar from '../components/TopBar';
import Sidebar from '../components/Sidebar';
import QuestionArea from '../components/QuestionArea';
import NavigationControls from '../components/NavigationControls';

export default function SimuladorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Settings from Dashboard Modal
  const timerMode = location.state?.timerMode || 'strict';
  const [answers, setAnswers] = useState({});
  const [reviewStatus, setReviewStatus] = useState({});

  const currentQuestion = MOCK_QUESTIONS[currentQuestionIdx];
  const isFirst = currentQuestionIdx === 0;
  const isLast = currentQuestionIdx === MOCK_QUESTIONS.length - 1;

  const handleSelectOption = (questionId, optionKey) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionKey
    }));
  };

  const handlePrevious = () => {
    if (!isFirst) setCurrentQuestionIdx(prev => prev - 1);
  };

  const handleNext = () => {
    if (!isLast) setCurrentQuestionIdx(prev => prev + 1);
  };

  const handleReviewToggle = () => {
    setReviewStatus(prev => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id]
    }));
  };

  const handleNavigate = (questionId) => {
    const idx = MOCK_QUESTIONS.findIndex(q => q.id === questionId);
    if (idx !== -1) setCurrentQuestionIdx(idx);
  };

  const handleFinish = () => {
    const confirmFinish = window.confirm("¿Estás seguro de finalizar el examen? No podrás cambiar tus respuestas después de esto.");
    if (confirmFinish) {
      // Navigate to results page passing the examId (hardcoded to 'unsaac-ordinario' for now as that's the only one implemented)
      // and pass the state of the answers
      navigate('/dashboard/resultados/unsaac-ordinario', { state: { answers } });
    }
  };

  return (
    <div className="simulador-layout">
      <TopBar 
        currentQuestion={currentQuestionIdx + 1}
        totalQuestions={MOCK_QUESTIONS.length}
        onFinish={handleFinish}
        timerMode={timerMode}
      />
      
      <main className="main-content">
        <Sidebar 
          questions={MOCK_QUESTIONS}
          currentQuestionId={currentQuestion.id}
          answers={answers}
          reviewStatus={reviewStatus}
          onNavigate={handleNavigate}
        />
        
        <div className="content-area">
          <QuestionArea 
            question={currentQuestion}
            selectedOption={answers[currentQuestion.id]}
            onSelectOption={handleSelectOption}
          >
            <NavigationControls 
              onPrevious={handlePrevious}
              onNext={handleNext}
              onReview={handleReviewToggle}
              isFirst={isFirst}
              isLast={isLast}
              isReview={!!reviewStatus[currentQuestion.id]}
            />
          </QuestionArea>
        </div>
      </main>
    </div>
  );
}
