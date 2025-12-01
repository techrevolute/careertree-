
import React from 'react';
import { BackIcon, LeafIcon } from './IconComponents';

interface QuizChoicePageProps {
    onChoice: (type: 'image' | 'text') => void;
    onBack: () => void;
}

const QuizChoicePage: React.FC<QuizChoicePageProps> = ({ onChoice, onBack }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-emerald-50 to-sky-50 p-6 text-center">
             <div className="max-w-2xl w-full">
                <button onClick={onBack} className="flex items-center gap-2 text-violet-600 font-semibold mb-8 hover:text-violet-800 transition-colors self-start">
                    <BackIcon className="w-5 h-5" />
                    Back to Home
                </button>
                <div className="animate-fade-in-up">
                    <LeafIcon className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight mb-4">
                        How would you like to discover yourself?
                    </h1>
                    <p className="text-lg text-gray-600 mb-10">
                        Choose the quiz style that you prefer. Both will help us understand your personality.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div onClick={() => onChoice('image')} className="bg-white p-8 rounded-2xl shadow-lg cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-emerald-600 mb-2">Visual Quiz</h2>
                            <p className="text-gray-600 mb-4">A 15-question quiz with images. Great for visual thinkers!</p>
                            <button className="bg-emerald-500 text-white font-bold py-2 px-6 rounded-full">Choose Visual</button>
                        </div>
                        <div onClick={() => onChoice('text')} className="bg-white p-8 rounded-2xl shadow-lg cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-violet-600 mb-2">Quick Text Quiz</h2>
                            <p className="text-gray-600 mb-4">A quick 10-question quiz with text options. Get results faster!</p>
                            <button className="bg-violet-500 text-white font-bold py-2 px-6 rounded-full">Choose Text</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuizChoicePage;
