export interface User {
  id: string;
  patientId?: string;
  email: string;
  role: "admin" | "patient" | "doctor" | "nurse" | "lab_scientist";
  name: string;
  dateOfBirth: string;
  birthCertificateNo: string;
  motherName: string;
  fatherName: string;
  caregiverName: string;
  contactNumber: string;
  villageOrSettlement: string;
  followUpAddress: string;
  phcFacility: string;
  lga: string;
  state: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  status: number;
  token: string;
  user: User;
}

export interface RegisterPatientResponse {
  saved: User;
  generatedPassword: string;
}

export interface MedicalRecord {
  id: string;
  patientId?: string;
  user?: User;
  temperature: string;
  bloodPressure: string;
  pulseRate: string;
  weight: string;
  malaria?: boolean;
  tuberculosis?: boolean;
  hepatitisB?: boolean;
  hepatitisC?: boolean;
  doctorNotes: string;
  labResults: {
    description: string;
  };
  amountBilled?: number;
  prescriptions?: string;
  aiDiagnosis?: {
    summary: string;
    symptoms: string[];
    recommendedTests: string[];
    possibleDiagnoses: {
      condition: string;
      confidence: string;
      reasoning: string;
    }[];
  };
  visitDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMedicalRecordDto {
  patientId: string;
  temperature: string;
  bloodPressure: string;
  pulseRate: string;
  weight: string;
  malaria?: boolean;
  tuberculosis?: boolean;
  hepatitisB?: boolean;
  hepatitisC?: boolean;
  doctorNotes: string;
  labResults: {
    description: string;
  };
  amountBilled?: number;
  prescriptions?: string;
  aiDiagnosis?: string;
}

export interface UpdateMedicalRecordDto {
  temperature?: string;
  bloodPressure?: string;
  pulseRate?: string;
  weight?: string;
  malaria?: boolean;
  tuberculosis?: boolean;
  hepatitisB?: boolean;
  hepatitisC?: boolean;
  doctorNotes?: string;
  labResults?: {
    description: string;
  };
  amountBilled?: number;
  prescriptions?: string;
  aiDiagnosis?: string;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
