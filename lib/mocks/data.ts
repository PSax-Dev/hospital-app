
import type { User, MedicalRecord } from "@/lib/types";

// ------------------------------------
// 1. DEMO LOGIN ACCOUNTS
// ------------------------------------

export const MOCK_STAFF_CREDENTIALS = {
  email: "admin.demo@clinic.test",
  password: "Demo123!",
};

export const MOCK_PATIENT_CREDENTIALS = {
  email: "patient.demo@clinic.test",
  password: "Demo123!",
};

// ------------------------------------
// 2. MOCK USERS
// ------------------------------------

export const mockUsers: User[] = [
  {
    id: "staff-001",
    email: "admin.demo@clinic.test",
    role: "admin",
    name: "Demo Administrator",
    dateOfBirth: "1985-04-12",
    birthCertificateNo: "DEMO-STAFF-001",
    motherName: "Demo Mother",
    fatherName: "Demo Father",
    caregiverName: "Demo Caregiver",
    contactNumber: "08000000001",
    villageOrSettlement: "Demo Settlement",
    followUpAddress: "Demo Address",
    phcFacility: "Demo Primary Health Centre",
    lga: "Demo LGA",
    state: "Rivers",
    createdAt: "2026-01-01T09:00:00.000Z",
    updatedAt: "2026-01-01T09:00:00.000Z",
  },

  {
    id: "patient-001",
    patientId: "PAT-0001",
    email: "patient.demo@clinic.test",
    role: "patient",
    name: "Alex Sample",
    dateOfBirth: "1995-06-15",
    birthCertificateNo: "DEMO-PATIENT-001",
    motherName: "Mary Sample",
    fatherName: "John Sample",
    caregiverName: "Mary Sample",
    contactNumber: "08000000002",
    villageOrSettlement: "Sample Community",
    followUpAddress: "Sample Street",
    phcFacility: "Demo Primary Health Centre",
    lga: "Demo LGA",
    state: "Rivers",
    createdAt: "2026-01-02T10:00:00.000Z",
    updatedAt: "2026-01-02T10:00:00.000Z",
  },

  {
    id: "patient-002",
    patientId: "PAT-0002",
    email: "jordan.demo@clinic.test",
    role: "patient",
    name: "Jordan Example",
    dateOfBirth: "1992-09-20",
    birthCertificateNo: "DEMO-PATIENT-002",
    motherName: "Grace Example",
    fatherName: "David Example",
    caregiverName: "Grace Example",
    contactNumber: "08000000003",
    villageOrSettlement: "Example Community",
    followUpAddress: "Example Avenue",
    phcFacility: "Demo Primary Health Centre",
    lga: "Demo LGA",
    state: "Rivers",
    createdAt: "2026-01-03T11:00:00.000Z",
    updatedAt: "2026-01-03T11:00:00.000Z",
  },
];

// ------------------------------------
// 3. MOCK MEDICAL RECORDS
// ------------------------------------

export const mockMedicalRecords: MedicalRecord[] = [
  {
    id: "record-001",
    patientId: "PAT-0001",
    user: mockUsers[1],

    temperature: "36.8",
    bloodPressure: "120/80",
    pulseRate: "76",
    weight: "68",

    malaria: false,
    tuberculosis: false,
    hepatitisB: false,
    hepatitisC: false,

    doctorNotes: "Demo medical record for testing the dashboard.",
    labResults: {
      description: "Sample laboratory results for demonstration.",
    },

    amountBilled: 2500,
    prescriptions: "Demo prescription - not for clinical use.",

    visitDate: "2026-02-10",
    createdAt: "2026-02-10T09:00:00.000Z",
    updatedAt: "2026-02-10T09:00:00.000Z",
  },

  {
    id: "record-002",
    patientId: "PAT-0002",
    user: mockUsers[2],

    temperature: "37.0",
    bloodPressure: "118/78",
    pulseRate: "80",
    weight: "72",

    malaria: false,
    tuberculosis: false,
    hepatitisB: false,
    hepatitisC: false,

    doctorNotes: "Second fictional record for dashboard testing.",
    labResults: {
      description: "Fictional laboratory data.",
    },

    amountBilled: 3000,
    prescriptions: "Demo prescription - not for clinical use.",

    visitDate: "2026-02-12",
    createdAt: "2026-02-12T10:30:00.000Z",
    updatedAt: "2026-02-12T10:30:00.000Z",
  },
];
