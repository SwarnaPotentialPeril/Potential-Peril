import React, { useState, useEffect } from 'react';
import { VerificationPoint, PointDetail } from '../types';

interface VerificationPointItemProps {
  point: VerificationPoint;
  processId: string;
  pointDetail: PointDetail; // Now receives the full point detail
  onUpdatePointDetail: (processId: string, pointId: string, newDetails: Partial<PointDetail>) => void;
  isKycProcess: boolean; // New prop to identify if it's a KYC process
}

const ValidationModal: React.FC<{ message: string; onClose: () => void }> = ({
  message,
  onClose,
}) => (
  <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-auto text-center">
      <p className="text-lg font-semibold text-gray-800 mb-4">{message}</p>
      <button
        onClick={onClose}
        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-colors"
      >
        Ok
      </button>
    </div>
  </div>
);

const VerificationPointItem: React.FC<VerificationPointItemProps> = ({
  point,
  processId,
  pointDetail,
  onUpdatePointDetail,
  isKycProcess,
}) => {
  const [currentDocumentNumber, setCurrentDocumentNumber] = useState<string>(
    pointDetail.documentNumber || '',
  );
  const [showValidationModal, setShowValidationModal] = useState<boolean>(false);
  const [validationMessage, setValidationMessage] = useState<string>('');

  useEffect(() => {
    // Sync internal state with prop changes, especially when navigating back/forth
    setCurrentDocumentNumber(pointDetail.documentNumber || '');
  }, [pointDetail.documentNumber]);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isKycProcess && pointDetail.documentNumber && !e.target.checked) {
      // Prevent unchecking for KYC points if a document is saved,
      // only allow deletion via the "Delete Document" button
      return;
    }
    onUpdatePointDetail(processId, point.id, { isChecked: e.target.checked });
  };

  const handleAddEditClick = () => {
    onUpdatePointDetail(processId, point.id, { isAddingDocument: !pointDetail.isAddingDocument });
  };

  const handleDeleteClick = () => {
    onUpdatePointDetail(processId, point.id, {
      documentNumber: null,
      isChecked: false, // Uncheck when document is deleted
      isAddingDocument: false, // Hide input field
    });
    setCurrentDocumentNumber(''); // Clear local input state
  };

  const handleSaveClick = () => {
    let isValid = true;
    let message = '';

    switch (point.type) {
      case 'aadhar':
        const aadharRegex = /^\d{12}$/;
        if (!aadharRegex.test(currentDocumentNumber)) {
          isValid = false;
          message = 'Please provide a correct Aadhar Number (12 digits numeric).';
        }
        break;
      case 'pan':
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        if (!panRegex.test(currentDocumentNumber)) {
          isValid = false;
          message = 'Please provide a correct PAN Number (e.g., ABCDE1234F).';
        }
        break;
      case 'voterEpic':
        const voterEpicRegex = /^[A-Z]{3}\d{7}$/;
        if (!voterEpicRegex.test(currentDocumentNumber)) {
          isValid = false;
          message = 'Please provide a correct Voter EPIC Number (e.g., ABC1234567).';
        }
        break;
      case 'passport':
        const passportRegex = /^[A-Z]{1}\d{7}$/;
        if (!passportRegex.test(currentDocumentNumber)) {
          isValid = false;
          message = 'Please provide a correct Passport Number (e.g., K1234567).';
        }
        break;
      default:
        // No specific validation for other types, or if type is not defined
        break;
    }

    if (!isValid) {
      setValidationMessage(message);
      setShowValidationModal(true);
      return;
    }

    // For all types, or if validation passes, save the document number
    onUpdatePointDetail(processId, point.id, {
      documentNumber: currentDocumentNumber,
      isChecked: true, // Automatically check the box when a document number is saved
      isAddingDocument: false,
    });
  };

  const handleCancelClick = () => {
    onUpdatePointDetail(processId, point.id, { isAddingDocument: false });
    setCurrentDocumentNumber(pointDetail.documentNumber || ''); // Reset input to previous saved value
  };

  return (
    <div className="flex flex-col p-2 rounded-md">
      <label className="flex items-center cursor-pointer hover:bg-teal-50 transition-colors duration-200 rounded-md">
        <input
          type="checkbox"
          className="form-checkbox h-5 w-5 text-teal-600 rounded focus:ring-teal-500"
          checked={pointDetail.isChecked}
          onChange={handleCheckboxChange}
        />
        <span className="ml-3 text-gray-700 text-sm md:text-base">{point.name}</span>
        {pointDetail.documentNumber && !pointDetail.isAddingDocument && (
          <span className="ml-2 text-xs text-gray-500 italic truncate max-w-[100px]">
            (Doc: {pointDetail.documentNumber})
          </span>
        )}
      </label>

      {isKycProcess && (
        <div className="ml-8 mt-2 flex flex-wrap gap-2 items-center">
          {!pointDetail.isAddingDocument ? (
            <>
              <button
                onClick={handleAddEditClick}
                className="px-3 py-1 text-sm bg-teal-500 hover:bg-teal-600 text-white rounded-md transition-colors"
              >
                {pointDetail.documentNumber ? 'Edit' : 'Add'} Document
              </button>
              {pointDetail.documentNumber && (
                <button
                  onClick={handleDeleteClick}
                  className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors"
                >
                  Delete Document
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-col w-full space-y-2">
              <input
                type="text"
                value={currentDocumentNumber}
                onChange={(e) => setCurrentDocumentNumber(e.target.value.toUpperCase())} {/* Convert to uppercase for PAN/EPIC/Passport */}
                placeholder={`Enter ${point.name} Number`}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-2"
                aria-label={`Enter ${point.name} Number`}
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveClick}
                  className="px-4 py-2 text-sm bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-colors flex-grow"
                >
                  Save
                </button>
                <button
                  onClick={handleCancelClick}
                  className="px-4 py-2 text-sm bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-md transition-colors flex-grow"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showValidationModal && (
        <ValidationModal
          message={validationMessage}
          onClose={() => setShowValidationModal(false)}
        />
      )}
    </div>
  );
};

export default VerificationPointItem;