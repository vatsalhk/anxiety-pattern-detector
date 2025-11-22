import React, { useState } from 'react';
import { QUIZ_QUESTIONS, RESULT_CATEGORIES } from './constants';
import type { Answer, CognitivePattern } from './types';
import QuestionCard from './components/QuestionCard';
import ResultsCard from './components/ResultsCard';
import ProgressBar from './components/ProgressBar';
import { BrainCircuitIcon } from './components/icons';

type QuizStatus = 'welcome' | 'in-progress' | 'results';

const App: React.FC = () => {
  const [status, setStatus] = useState<QuizStatus>('welcome');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleStartQuiz = () => {
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setStatus('in-progress');
  };

  const handleRestartQuiz = () => {
    handleStartQuiz();
  };

  const handleAnswerSelect = (score: number, pattern: CognitivePattern) => {
    const newAnswers = [...answers, { score, pattern }];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStatus('results');
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'welcome':
        return (
          <div className="text-center animate-fade-in">
            <BrainCircuitIcon className="w-20 h-20 mx-auto text-sky-600 mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              Anxiety Pattern Quiz
            </h1>
            <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-300 mb-6">
              Discover insights into your thinking habits. This quiz is a tool based on cognitive science principles, not a diagnostic test.
            </p>
            <p className="max-w-xl mx-auto text-xs text-slate-500 dark:text-slate-400 mb-8 p-2 border border-slate-300 dark:border-slate-600 rounded-md">
              <strong>Disclaimer:</strong> This is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </p>
            <button
              onClick={handleStartQuiz}
              className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
            >
              Start Quiz
            </button>
          </div>
        );

      case 'in-progress':
        return (
          <div className="w-full max-w-2xl animate-fade-in">
            <ProgressBar current={currentQuestionIndex + 1} total={QUIZ_QUESTIONS.length} />
            <div className="mt-8">
              <QuestionCard
                question={QUIZ_QUESTIONS[currentQuestionIndex]}
                questionNumber={currentQuestionIndex}
                onAnswer={handleAnswerSelect}
              />
            </div>
          </div>
        );

      case 'results':
        const totalScore = answers.reduce((sum, answer) => sum + answer.score, 0);
        const maxPossibleScore = QUIZ_QUESTIONS.reduce((acc, question) => 
            acc + Math.max(...question.options.map(o => o.score)), 0
        );
        const resultCategory = RESULT_CATEGORIES.find(cat => totalScore >= cat.minScore) || RESULT_CATEGORIES[RESULT_CATEGORIES.length - 1];
        
        return (
            <ResultsCard
              score={totalScore}
              maxScore={maxPossibleScore}
              category={resultCategory}
              feedback={resultCategory.detailedFeedback}
              onRestart={handleRestartQuiz}
            />
        );
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans text-slate-800 dark:text-slate-200">
      <div className="w-full max-w-4xl flex items-center justify-center p-4">
        {renderContent()}
      </div>
    </main>
  );
};

export default App;