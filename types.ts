export interface VerificationPoint {
  id: string;
  name: string;
  type?: 'aadhar' | 'pan' | 'voterEpic' | 'passport'; // Added for specific validation needs
}

export interface PointDetail {
  isChecked: boolean;
  documentNumber: string | null;
  isAddingDocument: boolean; // For UI state within the item
}

export interface CheckedState {
  [processId: string]: {
    [pointId: string]: PointDetail;
  };
}

// Add the missing VerificationProcess interface
export interface VerificationProcess {
  id: string;
  name: string;
  points: VerificationPoint[];
  maxScore: number;
}