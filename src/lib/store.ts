import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface PatientData {
  firstName: string;
  lastName: string;
  dob: string;
  patientType: 'new' | 'followup';
  appointmentType: string;
  previousVisits?: {
    chiefComplaint: string;
    hpi: string;
    date: string;
  }[];
}

export interface ClinicalNote {
  chiefComplaint: string;
  hpi: string;
  systemsReview?: string;
}

interface IntakeStore {
  // Patient data
  patientData: PatientData;
  setPatientData: (data: Partial<PatientData>) => void;

  // Chat
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;

  // Clinical notes
  clinicalNote: ClinicalNote;
  setClinicalNote: (note: ClinicalNote) => void;

  // UI state
  currentStep: 'checkin' | 'chat' | 'review' | 'emr';
  setCurrentStep: (step: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isChatComplete: boolean;
  setIsChatComplete: (complete: boolean) => void;

  // Reset
  reset: () => void;
}

const initialPatientData: PatientData = {
  firstName: '',
  lastName: '',
  dob: '',
  patientType: 'new',
  appointmentType: 'Comprehensive Eye Exam',
};

const initialClinicalNote: ClinicalNote = {
  chiefComplaint: '',
  hpi: '',
};

export const useIntakeStore = create<IntakeStore>((set) => ({
  // Patient data
  patientData: initialPatientData,
  setPatientData: (data) =>
    set((state) => ({
      patientData: { ...state.patientData, ...data },
    })),

  // Chat
  messages: [],
  addMessage: (message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date(),
        },
      ],
    })),
  clearMessages: () => set({ messages: [] }),

  // Clinical notes
  clinicalNote: initialClinicalNote,
  setClinicalNote: (note) => set({ clinicalNote: note }),

  // UI state
  currentStep: 'checkin',
  setCurrentStep: (step) => set({ currentStep: step as any }),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  isChatComplete: false,
  setIsChatComplete: (complete) => set({ isChatComplete: complete }),

  // Reset
  reset: () =>
    set({
      patientData: initialPatientData,
      messages: [],
      clinicalNote: initialClinicalNote,
      currentStep: 'checkin',
      isLoading: false,
      isChatComplete: false,
    }),
}));
