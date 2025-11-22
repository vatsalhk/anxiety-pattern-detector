import React from 'react';
import type { ResultCategory } from '../types';

interface ResultsCardProps {
  score: number;
  maxScore: number;
  category: ResultCategory;
  feedback: string;
  onRestart: () => void;
}

const ResultsCard: React.FC<ResultsCardProps> = ({ score, maxScore, category, feedback, onRestart }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 md:p-8 animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-800 dark:text-slate-100 mb-4">Quiz Complete</h2>
      <div className="text-center mb-6">
        <p className="text-lg text-slate-600 dark:text-slate-300">Your Result:</p>
        <p className={`text-4xl font-extrabold ${category.color}`}>{category.level}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Total Score: {score} / {maxScore}</p>
      </div>

      <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-lg text-slate-700 dark:text-slate-200 space-y-4 whitespace-pre-wrap mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Detailed Feedback</h3>
        <p>{feedback}</p>
      </div>

      <div className="mb-8 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-4">
         <p className="mb-4"><strong>Disclaimer:</strong> This quiz is for informational purposes only. It is not a diagnostic tool and does not constitute medical advice. If you are concerned about your mental health, please consult a qualified healthcare professional.</p>
         
         <p className="font-semibold mb-2">Credible Sources & Resources:</p>
         <ul className="list-disc list-inside space-y-1 pl-2">
            <li><a href="https://www.nimh.nih.gov/health/topics/anxiety-disorders" target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline">National Institute of Mental Health (NIMH)</a></li>
            <li><a href="https://adaa.org/" target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline">Anxiety and Depression Association of America (ADAA)</a></li>
             <li><a href="https://www.mayoclinic.org/diseases-conditions/anxiety/symptoms-causes/syc-20350961" target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline">Mayo Clinic - Anxiety Disorders</a></li>
         </ul>
      </div>

      <div className="text-center">
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-sky-600 text-white font-bold rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        >
          Take Quiz Again
        </button>
      </div>
    </div>
  );
};

export default ResultsCard;