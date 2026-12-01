export const CLEARANCE_TYPE_TO_STUDENT_TYPE = {
  "ALUMNI CLEARANCE DUES": "undergraduate",
  "ALUMNI CLEARANCE DUES - MSC": "MSC",
  "ALUMNI CLEARANCE DUES - PGD": "PGD",
  "ALUMNI CLEARANCE DUES - PHD": "PHD",
  "ALUMNI CLEARANCE DUES - MBA": "MBA",
  "ALUMNI CLEARANCE DUES - M. ENG": "M.ENG",
  "ALUMNI CLEARANCE DUES - M. PHIL": "M.PHIL",
};

export const getStudentTypeFromClearance = (transactionType) => CLEARANCE_TYPE_TO_STUDENT_TYPE[transactionType] || null;
