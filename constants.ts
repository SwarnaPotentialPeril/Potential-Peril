import { VerificationProcess } from './types';

export const VERIFICATION_PROCESSES: VerificationProcess[] = [
  {
    id: 'digital-kyc',
    name: 'Digital KYC',
    points: [
      { id: 'aadhar', name: 'Aadhar', type: 'aadhar' },
      { id: 'pan', name: 'PAN', type: 'pan' },
      { id: 'voter-epic', name: 'Voter EPIC', type: 'voterEpic' },
      { id: 'passport', name: 'Passport', type: 'passport' },
    ],
    maxScore: 10,
  },
  {
    id: 'previous-employment',
    name: 'Previous Employment Check',
    points: [
      { id: 'emp-history', name: 'Employment History' },
      { id: 'period-of-employment', name: 'Period of employment' },
      { id: 'job-titles', name: 'Job titles' },
      { id: 'job-roles', name: 'Job Roles' },
      { id: 'job-responsibility', name: 'Job Responsibility' },
      { id: 'salary-info', name: 'Salary information' },
      { id: 'reason-for-leaving', name: 'Reason for leaving' },
      { id: 'other-details', name: 'Any other details' },
    ],
    maxScore: 20,
  },
  {
    id: 'education-check',
    name: 'Education Check',
    points: [
      { id: 'degrees-earned', name: 'Degrees earned' },
      { id: 'exam-scores', name: 'Exam Scores' },
      { id: 'attendance-dates', name: 'Attendance dates' },
      { id: 'professional-license', name: 'Professional License' },
      { id: 'other-certification', name: 'Other Certification' },
    ],
    maxScore: 15,
  },
  {
    id: 'financial-check',
    name: 'Financial Check',
    points: [
      { id: 'cibil', name: 'CIBIL' },
      { id: 'crif', name: 'CRIF' },
      { id: 'experian', name: 'Experian' },
    ],
    maxScore: 5,
  },
  {
    id: 'reference-check',
    name: 'Reference Check',
    points: [
      { id: 'ref-feedback', name: 'Reference feedback' },
      { id: 'char-feedback', name: 'Character Feedback' },
      { id: 'role-feedback', name: 'Role Feedback' },
      { id: 'personal-skills', name: 'Personal Skills' },
    ],
    maxScore: 10,
  },
  {
    id: 'background-check',
    name: 'Background Check',
    points: [
      { id: 'criminal-records', name: 'Criminal Records' },
      { id: 'address-verification', name: 'Address Verification' },
      { id: 'area-reference', name: 'Area Reference' },
      { id: 'family-details-check', name: 'Family Details Check' },
    ],
    maxScore: 15,
  },
  {
    id: 'social-media-screening',
    name: 'Social Media Screening',
    points: [
      { id: 'facebook', name: 'Facebook' },
      { id: 'linkedin', name: 'Linkedin' },
      { id: 'x-twitter', name: 'X (Twitter)' },
    ],
    maxScore: 5,
  },
  {
    id: 'skills-aptitude-test',
    name: 'Skills and Aptitude test',
    points: [
      { id: 'linkedin-learning', name: 'Linkedin Learning' },
      { id: 'coursera', name: 'Coursera' },
      { id: 'degreed', name: 'Degreed' },
      { id: 'special-skill-test', name: 'Special Skill Test' },
    ],
    maxScore: 10,
  },
  {
    id: 'medical-drug-test',
    name: 'Medical test/Drug Test',
    points: [
      { id: 'physical-medicals', name: 'Physical Medicals' },
      { id: 'assessment-form', name: 'Assessment Form' },
      { id: 'doctors-observation', name: 'Doctor\'s Observation' },
    ],
    maxScore: 10,
  },
];

export const TOTAL_MAX_SCORE = VERIFICATION_PROCESSES.reduce((sum, process) => sum + process.maxScore, 0); // Should be 100