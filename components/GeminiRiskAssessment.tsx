import React, { useState, useCallback } from 'react';
import { generateRiskAssessment } from '../services/geminiService';
import { CheckedState, VerificationProcess, PointDetail } from '../types';

interface GeminiRiskAssessmentProps {
  currentScore: number;
  checkedState: CheckedState;
  verificationProcesses: VerificationProcess[];
}

const GeminiRiskAssessment: React.FC<GeminiRiskAssessmentProps> = ({
  currentScore,
  checkedState,
  verificationProcesses,
}) => {
  const [assessment, setAssessment] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const generateAssessment = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setAssessment('');

    const checkedPoints: { processName: string; pointName: string }[] = [];
    for (const process of verificationProcesses) {
      if (checkedState[process.id]) {
        for (const point of process.points) {
          const pointDetail: PointDetail = checkedState[process.id][point.id];
          if (pointDetail && pointDetail.isChecked) {
            checkedPoints.push({ processName: process.name, pointName: point.name });
          }
        }
      }
    }

    try {
      const result = await generateRiskAssessment({
        score: currentScore,
        checkedPoints,
      });
      setAssessment(result);
    } catch (err: any) {
      console.error('Failed to get Gemini assessment:', err);
      setError(`Error fetching assessment: ${err.message || 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  }, [currentScore, checkedState, verificationProcesses]); // Dependencies for useCallback

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
      <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">AI Risk Assessment</h3>
      <button
        onClick={generateAssessment}
        disabled={isLoading}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Generating...
          </div>
        ) : (
          'Generate Risk Assessment'
        )}
      </button>

      {error && (
        <p className="mt-4 text-red-600 bg-red-100 p-3 rounded-md border border-red-200">
          Error: {error}
        </p>
      )}

      {assessment && (
        <div className="mt-6 p-4 bg-gray-100 rounded-md border border-gray-200 text-gray-800 whitespace-pre-wrap">
          <p className="font-semibold text-lg mb-2">Assessment:</p>
          <p>{assessment}</p>
        </div>
      )}
    </div>
  );
};

export default GeminiRiskAssessment;