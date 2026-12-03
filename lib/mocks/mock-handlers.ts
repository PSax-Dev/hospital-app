
import MockAdapter from "axios-mock-adapter";
import type { AxiosInstance } from "axios";
import type {
  User,
  MedicalRecord,
  PaginatedResponse,
} from "@/lib/types";

import {
  mockUsers,
  mockMedicalRecords,
  MOCK_STAFF_CREDENTIALS,
  MOCK_PATIENT_CREDENTIALS,
} from "./data";

type RequestBody = Record<string, any>;

// ------------------------------------
// HELPERS
// ------------------------------------

function getRequestBody(config: { data?: unknown }): RequestBody {
  if (typeof config.data === "string") {
    try {
      return JSON.parse(config.data) as RequestBody;
    } catch {
      return {};
    }
  }

  if (config.data && typeof config.data === "object") {
    return config.data as RequestBody;
  }

  return {};
}

function getQueryParam(
  url: string | undefined,
  key: string,
): string | null {
  const query = url?.split("?")[1] ?? "";
  return new URLSearchParams(query).get(key);
}

function paginate<T>(
  items: T[],
  page: number,
  limit: number,
): PaginatedResponse<T> {
  const safePage = Math.max(1, page);
  const safeLimit = Math.max(1, limit);
  const startIndex = (safePage - 1) * safeLimit;

  return {
    data: items.slice(startIndex, startIndex + safeLimit),
    total: items.length,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.ceil(items.length / safeLimit),
  };
}

// ------------------------------------
// MOCK API
// ------------------------------------

export function setupMockHandlers(api: AxiosInstance) {
  const mock = new MockAdapter(api, {
    delayResponse: 400,

    // Never allow an unhandled request to reach
    // the actual backend while mock mode is active.
    onNoMatch: "throwException",
  });

  // ----------------------------------
  // 1. STAFF LOGIN
  // ----------------------------------

  mock.onPost("/auth/login/admin").reply((config) => {
    const body = getRequestBody(config);

    const user = mockUsers.find(
      (item) =>
        item.email === body.email &&
        item.role === "admin",
    );

    if (
      !user ||
      body.email !== MOCK_STAFF_CREDENTIALS.email ||
      body.password !== MOCK_STAFF_CREDENTIALS.password
    ) {
      return [
        401,
        { message: "Invalid staff login credentials" },
      ];
    }

    return [
      200,
      {
        status: 200,
        token: "mock-staff-token",
        user,
      },
    ];
  });

  // ----------------------------------
  // 2. PATIENT LOGIN
  // ----------------------------------

  mock.onPost("/auth/login/patient").reply((config) => {
    const body = getRequestBody(config);

    const user = mockUsers.find(
      (item) =>
        item.email === body.email &&
        item.role === "patient",
    );

    if (
      !user ||
      body.email !== MOCK_PATIENT_CREDENTIALS.email ||
      body.password !== MOCK_PATIENT_CREDENTIALS.password
    ) {
      return [
        401,
        { message: "Invalid patient login credentials" },
      ];
    }

    return [
      200,
      {
        status: 200,
        token: "mock-patient-token",
        user,
      },
    ];
  });

  // ----------------------------------
  // 3. REGISTER PATIENT
  // ----------------------------------

  mock.onPost("/user/register").reply((config) => {
    const body = getRequestBody(config);

    const newPatient: User = {
      id: `patient-${Date.now()}`,
      patientId: `PAT-${String(mockUsers.length + 1).padStart(4, "0")}`,
      email: String(body.email ?? ""),
      role: "patient",
      name: String(body.name ?? ""),
      dateOfBirth: String(body.dateOfBirth ?? ""),
      birthCertificateNo: String(body.birthCertificateNo ?? ""),
      motherName: String(body.motherName ?? ""),
      fatherName: String(body.fatherName ?? ""),
      caregiverName: String(body.caregiverName ?? ""),
      contactNumber: String(body.contactNumber ?? ""),
      villageOrSettlement: String(body.villageOrSettlement ?? ""),
      followUpAddress: String(body.followUpAddress ?? ""),
      phcFacility: String(body.phcFacility ?? ""),
      lga: String(body.lga ?? ""),
      state: String(body.state ?? ""),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockUsers.push(newPatient);

    return [
      201,
      {
        saved: newPatient,
        generatedPassword: "PatientDemo123!",
      },
    ];
  });

  // ----------------------------------
  // 4. GET PATIENT LIST
  // ----------------------------------

  mock.onGet(/\/user(?:\?.*)?$/).reply((config) => {
    const page = Number(getQueryParam(config.url, "page")) || 1;
    const limit = Number(getQueryParam(config.url, "limit")) || 10;

    return [
      200,
      paginate(mockUsers, page, limit),
    ];
  });

  // ----------------------------------
  // 5. GET PATIENT PORTAL RECORDS
  // ----------------------------------

  mock.onGet(/\/user\/records(?:\?.*)?$/).reply((config) => {
    const page = Number(getQueryParam(config.url, "page")) || 1;
    const limit = Number(getQueryParam(config.url, "limit")) || 10;

    let currentUser: User | null = null;

    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        try {
          currentUser = JSON.parse(storedUser) as User;
        } catch {
          currentUser = null;
        }
      }
    }

    const records = mockMedicalRecords.filter(
      (record) =>
        record.patientId === currentUser?.patientId ||
        record.patientId === currentUser?.id,
    );

    return [
      200,
      paginate(records, page, limit),
    ];
  });

  // ----------------------------------
  // 6. GET RECORDS FOR A PATIENT
  // ----------------------------------

  mock.onGet(/\/medical-record\/patient(?:\?.*)?$/).reply((config) => {
    const requestedPatientId = getQueryParam(
      config.url,
      "patientId",
    );

    const page = Number(getQueryParam(config.url, "page")) || 1;
    const limit = Number(getQueryParam(config.url, "limit")) || 10;

    const patient = mockUsers.find(
      (user) =>
        user.id === requestedPatientId ||
        user.patientId === requestedPatientId,
    );

    const patientRecordId =
      patient?.patientId ?? requestedPatientId;

    const records = mockMedicalRecords.filter(
      (record) => record.patientId === patientRecordId,
    );

    return [
      200,
      paginate(records, page, limit),
    ];
  });

  // ----------------------------------
  // 7. GET INDIVIDUAL PATIENT
  // ----------------------------------

  mock.onGet(/\/user\/[^/?]+(?:\?.*)?$/).reply((config) => {
    const patientId = config.url
      ?.split("?")[0]
      .split("/")
      .pop();

    const patient = mockUsers.find(
      (user) =>
        user.id === patientId ||
        user.patientId === patientId,
    );

    if (!patient) {
      return [
        404,
        { message: "Patient not found" },
      ];
    }

    return [200, patient];
  });

  // ----------------------------------
  // 8. CREATE MEDICAL RECORD
  // ----------------------------------

  mock.onPost("/medical-record").reply((config) => {
    const body = getRequestBody(config);

    const patient = mockUsers.find(
      (user) =>
        user.patientId === body.patientId ||
        user.id === body.patientId,
    );

    if (!patient) {
      return [
        404,
        { message: "Patient not found" },
      ];
    }

    const newRecord: MedicalRecord = {
      id: `record-${Date.now()}`,
      patientId: patient.patientId,
      user: patient,

      temperature: String(body.temperature ?? ""),
      bloodPressure: String(body.bloodPressure ?? ""),
      pulseRate: String(body.pulseRate ?? ""),
      weight: String(body.weight ?? ""),

      malaria: body.malaria,
      tuberculosis: body.tuberculosis,
      hepatitisB: body.hepatitisB,
      hepatitisC: body.hepatitisC,

      doctorNotes: String(body.doctorNotes ?? ""),
      labResults: body.labResults ?? { description: "" },

      amountBilled: body.amountBilled,
      prescriptions: body.prescriptions,

      visitDate: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockMedicalRecords.unshift(newRecord);

    return [201, newRecord];
  });

  // ----------------------------------
  // 9. GENERATE MOCK AI RESPONSE
  // ----------------------------------

  mock.onPost("/medical-record/ai-diagnosis").reply((config) => {
    const body = getRequestBody(config);

    return [
      200,
      {
        patientId: body.patientId,
        recordSummary:
          "Fictional summary created for interface testing.",

        aiDiagnosis: {
          summary:
            "Demo response only. No clinical assessment has been performed.",

          symptoms: [
            "Sample symptom one",
            "Sample symptom two",
          ],

          possibleDiagnoses: [
            {
              condition: "Demo condition",
              confidence: "Not clinically assessed",
              reasoning:
                "Placeholder content for testing the interface.",
            },
          ],

          recommendedTests: [
            "Demo laboratory test",
            "Demo follow-up assessment",
          ],
        },
      },
    ];
  });

  // ----------------------------------
  // 10. UPDATE MEDICAL RECORD
  // ----------------------------------

  mock.onPatch(/\/medical-record\/[^/?]+(?:\?.*)?$/).reply((config) => {
    const recordId = config.url
      ?.split("?")[0]
      .split("/")
      .pop();

    const body = getRequestBody(config);

    const recordIndex = mockMedicalRecords.findIndex(
      (record) => record.id === recordId,
    );

    if (recordIndex === -1) {
      return [
        404,
        { message: "Medical record not found" },
      ];
    }

    const updatedRecord: MedicalRecord = {
      ...mockMedicalRecords[recordIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    mockMedicalRecords[recordIndex] = updatedRecord;

    return [200, updatedRecord];
  });

  return mock;
}
