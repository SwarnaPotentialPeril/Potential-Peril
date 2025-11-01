import React from 'react';
import { VerificationProcess, CheckedState, PointDetail } from '../types';
import VerificationPointItem from './VerificationPointItem';

interface VerificationProcessCardProps {
  process: VerificationProcess;
  checkedState: CheckedState;
  onUpdatePointDetail: (processId: string, pointId: string, newDetails: Partial<PointDetail>) => void;
}

const VerificationProcessCard: React.FC<VerificationProcessCardProps> = ({
  process,
  checkedState,
  onUpdatePointDetail,
}) => {
  const getPointDetail = (pointId: string): PointDetail =>
    checkedState[process.id]?.[pointId] || { isChecked: false, documentNumber: null, isAddingDocument: false };

  const isDigitalKycProcess = process.id === 'digital-kyc';

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-4">
      <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">{process.name}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {process.points.map((point) => (
          <VerificationPointItem
            key={point.id}
            point={point}
            processId={process.id}
            pointDetail={getPointDetail(point.id)}
            onUpdatePointDetail={onUpdatePointDetail}
            isKycProcess={isDigitalKycProcess}
          />
        ))}
      </div>
    </div>
  );
};

export default VerificationProcessCard;