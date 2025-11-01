import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import VerificationProcessCard from './components/VerificationProcessCard';
import ScoreDisplay from './components/ScoreDisplay';
import GeminiRiskAssessment from './components/GeminiRiskAssessment';
import { VERIFICATION_PROCESSES, TOTAL_MAX_SCORE } from './constants';
import { CheckedState, PointDetail } from './types';

const App: React.FC = () => {
  const [checkedState, setCheckedState] = useState<CheckedState>(() => {
    const initialState: CheckedState = {};
    VERIFICATION_PROCESSES.forEach(process => {
      initialState[process.id] = {};
      process.points.forEach(point => {
        initialState[process.id][point.id] = {
          isChecked: false,
          documentNumber: null,
          isAddingDocument: false
        };
      });
    });
    return initialState;
  });

  const [currentScore, setCurrentScore] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(0); // 0 to VERIFICATION_PROCESSES.length (for summary page)

  const calculateScore = useCallback(() => {
    let score = 0;
    VERIFICATION_PROCESSES.forEach(process => {
      const checkedPointsInProcess = Object.values(checkedState[process.id]).filter(
        (pointDetail) => pointDetail.isChecked,
      ).length;
      if (process.points.length > 0) {
        score += (checkedPointsInProcess / process.points.length) * process.maxScore;
      }
    });
    setCurrentScore(score);
  }, [checkedState]);

  useEffect(() => {
    calculateScore();
  }, [checkedState, calculateScore]);

  const handleUpdatePointDetail = useCallback(
    (processId: string, pointId: string, newDetails: Partial<PointDetail>) => {
      setCheckedState((prevState) => ({
        ...prevState,
        [processId]: {
          ...prevState[processId],
          [pointId]: {
            ...prevState[processId][pointId],
            ...newDetails,
          },
        },
      }));
    },
    [],
  );

  const handleResetScore = useCallback(() => {
    const initialState: CheckedState = {};
    VERIFICATION_PROCESSES.forEach(process => {
      initialState[process.id] = {};
      process.points.forEach(point => {
        initialState[process.id][point.id] = {
          isChecked: false,
          documentNumber: null,
          isAddingDocument: false
        };
      });
    });
    setCheckedState(initialState);
    setCurrentPage(0); // Go back to the first page after reset
  }, []);

  const handleNextPage = () => {
    if (currentPage < VERIFICATION_PROCESSES.length) {
      setCurrentPage(prevPage => prevPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prevPage => prevPage - 1);
    }
  };

  const isFirstPage = currentPage === 0;
  const isSummaryPage = currentPage === VERIFICATION_PROCESSES.length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-serif text-center">
          {isSummaryPage ? 'Overall Assessment' : `Verification Process ${currentPage + 1} of ${VERIFICATION_PROCESSES.length}`}
        </h2>

        {/* Render current verification process card */}
        {!isSummaryPage && (
          <VerificationProcessCard
            process={VERIFICATION_PROCESSES[currentPage]}
            checkedState={checkedState}
            onUpdatePointDetail={handleUpdatePointDetail}
          />
        )}

        {/* Render summary and AI assessment on the final page */}
        {isSummaryPage && (
          <div className="lg:col-span-1">
            <ScoreDisplay score={currentScore} />
            <div className="mb-4">
              <button
                onClick={handleResetScore}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out"
              >
                Reset All Selections
              </button>
            </div>
            <GeminiRiskAssessment
              currentScore={currentScore}
              checkedState={checkedState}
              verificationProcesses={VERIFICATION_PROCESSES}
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 p-4 bg-white rounded-lg shadow-md">
          <button
            onClick={handlePreviousPage}
            disabled={isFirstPage}
            className={`px-6 py-3 rounded-lg font-bold transition duration-300 ease-in-out ${
              isFirstPage
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-700 hover:bg-gray-800 text-white'
            }`}
          >
            Back
          </button>
          {!isSummaryPage ? (
            <button
              onClick={handleNextPage}
              className="px-6 py-3 rounded-lg font-bold bg-teal-600 hover:bg-teal-700 text-white transition duration-300 ease-in-out"
            >
              Next
            </button>
          ) : (
            // Placeholder for alignment
            <div className="w-[84px]"></div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;