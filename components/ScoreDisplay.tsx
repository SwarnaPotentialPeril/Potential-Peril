import React from 'react';
import { TOTAL_MAX_SCORE } from '../constants';

interface ScoreDisplayProps {
  score: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score }) => {
  const percentage = (score / TOTAL_MAX_SCORE) * 100;
  const scoreColor =
    percentage < 50
      ? 'bg-red-500' // High Risk
      : percentage >= 50 && percentage <= 75
      ? 'bg-yellow-500' // Moderate Risk
      : 'bg-green-500'; // Low Risk

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-4 text-center">
      <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">Employee Credit Score</h3>
      <div className="relative w-full h-8 bg-gray-200 rounded-full overflow-hidden mb-4">
        <div
          className={`h-full ${scoreColor} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
          {score.toFixed(2)} / {TOTAL_MAX_SCORE} ({percentage.toFixed(1)}%)
        </span>
      </div>
      <p className="text-4xl md:text-6xl font-bold text-teal-600 mb-2">{score.toFixed(0)}</p>
      <p className="text-gray-600">Total Score</p>
    </div>
  );
};

export default ScoreDisplay;