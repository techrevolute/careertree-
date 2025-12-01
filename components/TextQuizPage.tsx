import React, { useState, useMemo } from 'react';
import { textQuizQuestions } from '../data/textQuizData';
import { TextAnswer, RIASEC } from '../types';
import Loader from './common/Loader';
import ProgressTracker from './common/ProgressTracker';

interface TextQuizPageProps {
  onQuizComplete: (answers: TextAnswer[]) => void;
}

const TextQuizPage: React.FC<TextQuizPageProps> = ({ onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<TextAnswer[]>([]);
  const [selected, setSelected] = useState<RIASEC | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const currentQuestion = useMemo(() => textQuizQuestions[currentQuestionIndex], [currentQuestionIndex]);

  const handleSelect = (riasecType: RIASEC) => {
    setSelected(riasecType);
    
    // Auto-advance to next question
    const newAnswer: TextAnswer = {
      questionId: currentQuestion.id,
      selected: riasecType,
    };
    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);
    
    setTimeout(() => {
        setSelected(null);
        if (currentQuestionIndex < textQuizQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setIsSubmitting(true);
            onQuizComplete(updatedAnswers);
        }
    }, 300); // Short delay for user to see selection
  };
  
  if (isSubmitting) {
      return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center text-center p-4 bg-stone-50">
            <Loader />
            <h2 className="text-2xl font-bold text-gray-700 mt-6">Analyzing your answers...</h2>
            <p className="text-gray-500">Getting your results ready!</p>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-center p-4 md:p-8">
      <div className="max-w-2xl mx-auto w-full">
        <div className="mb-8">
          <p className="text-center text-violet-600 font-semibold mb-2">
            Question {currentQuestionIndex + 1} of {textQuizQuestions.length}
          </p>
          <ProgressTracker current={currentQuestionIndex + 1} total={textQuizQuestions.length} />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">{currentQuestion.text}</h2>
        
        <div className="space-y-4">
            {currentQuestion.options.map((option, index) => (
                <button
                    key={index}
                    onClick={() => handleSelect(option.riasecType)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 text-lg font-medium ${selected === option.riasecType ? 'bg-emerald-100 border-emerald-500' : 'bg-white border-gray-200 hover:border-violet-300 hover:bg-violet-50'}`}
                >
                    {option.text}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default TextQuizPage;
