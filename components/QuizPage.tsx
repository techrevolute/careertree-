import React, { useState, useMemo } from 'react';
import { quizQuestions } from '../data/quizData';
import { Answer, QuestionOption, RIASEC } from '../types';
import { CheckCircleIcon } from './IconComponents';
import Loader from './common/Loader';
import ProgressTracker from './common/ProgressTracker';

interface QuizPageProps {
  onQuizComplete: (answers: Answer[]) => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selected, setSelected] = useState<RIASEC | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const currentQuestion = useMemo(() => quizQuestions[currentQuestionIndex], [currentQuestionIndex]);

  const handleSelect = (option: QuestionOption) => {
    setSelected(option.riasecType);
  };

  const handleNext = () => {
    if (!selected) return;

    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      selected: selected,
    };
    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);
    
    setSelected(null);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsSubmitting(true);
      onQuizComplete(updatedAnswers);
    }
  };
  
  if (isSubmitting) {
      return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center text-center p-4 bg-stone-50">
            <Loader />
            <h2 className="text-2xl font-bold text-gray-700 mt-6">Analyzing your results...</h2>
            <p className="text-gray-500">Planting the seeds for your future career!</p>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between p-4 md:p-8">
      <div>
        <div className="mb-6 max-w-4xl mx-auto">
          <p className="text-center text-violet-600 font-semibold mb-2">
            Question {currentQuestionIndex + 1} of {quizQuestions.length}
          </p>
          <ProgressTracker current={currentQuestionIndex + 1} total={quizQuestions.length} />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">Which activity do you feel most connected to?</h2>
        <p className="text-center text-gray-500 mb-8">Choose the one that best represents you.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 max-w-7xl mx-auto w-full">
        {currentQuestion.options.map((option, index) => (
          <div 
            key={index} 
            className={`relative rounded-xl overflow-hidden shadow-md group transition-all duration-300 cursor-pointer ${selected === option.riasecType ? 'ring-4 ring-violet-500 scale-105' : 'hover:scale-[1.02]'}`}
            onClick={() => handleSelect(option)}
          >
            <img src={option.imageUrl} alt={option.label} className="w-full h-40 md:h-48 object-cover" />
             <div className="absolute bottom-0 left-0 right-0 p-2 bg-black bg-opacity-50">
                <p className="text-white text-sm font-semibold text-center truncate">{option.label}</p>
            </div>
             {selected === option.riasecType && (
              <div className="absolute top-2 right-2 w-8 h-8 bg-violet-500 text-white rounded-full flex items-center justify-center shadow-md">
                <CheckCircleIcon className="w-6 h-6"/>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={handleNext}
          disabled={!selected}
          className="bg-violet-500 text-white font-bold py-3 px-12 rounded-full shadow-lg transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none hover:bg-violet-600"
        >
          {currentQuestionIndex < quizQuestions.length - 1 ? 'Next' : 'Finish & See Results'}
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
