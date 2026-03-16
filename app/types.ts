export type AppointmentType = "consultation" | "prestation";
export type AppointmentStatus = "validated" | "cancelled";

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone: string;
  email?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patient: Patient;
  date: Date;
  startTime: string;
  endTime: string;
  type: AppointmentType;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
}

export type CalendarView = "day" | "week" | "month";
