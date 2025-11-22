import React, { useState, useEffect } from 'react';
import type { Question, Option, CognitivePattern } from '../types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  onAnswer: (score: number, pattern: CognitivePattern) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, questionNumber, onAnswer }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    setFadingOut(false);
    setSelected(null);
  }, [questionNumber]);

  const handleSelect = (option: Option) => {
    setSelected(option.text);
    setFadingOut(true);
    setTimeout(() => {
      onAnswer(option.score, option.pattern);
    }, 300); // Match fade-out duration
  };

  return (
    <div className={`transition-opacity duration-300 ${fadingOut ? 'opacity-0' : 'opacity-100'}`}>
      <h2 className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-6 text-center">
        {question.text}
      </h2>
      <div className="space-y-3">
        {question.options.map((option) => (
          <button
            key={option.text}
            onClick={() => handleSelect(option)}
            disabled={!!selected}
            className={`w-full text-left p-4 border-2 rounded-lg text-slate-700 dark:text-slate-200 transition-all duration-200 ease-in-out transform disabled:cursor-not-allowed
              ${
                selected === null
                  ? 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-slate-700 hover:shadow-md'
                  : selected === option.text
                  ? 'border-sky-600 bg-sky-100 dark:bg-sky-900 ring-2 ring-sky-500 scale-105 shadow-lg'
                  : 'border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 opacity-50'
              }`}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
