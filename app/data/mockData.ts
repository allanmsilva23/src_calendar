import { Appointment, Patient } from "../types";

export const mockPatients: Patient[] = [
  {
    id: "p1",
    firstName: "Marie",
    lastName: "Dubois",
    dateOfBirth: "1985-03-15",
    phone: "06 12 34 56 78",
    email: "marie.dubois@email.fr"
  },
  {
    id: "p2",
    firstName: "Jean",
    lastName: "Martin",
    dateOfBirth: "1978-07-22",
    phone: "06 23 45 67 89"
  },
  {
    id: "p3",
    firstName: "Sophie",
    lastName: "Bernard",
    dateOfBirth: "1992-11-08",
    phone: "06 34 56 78 90",
    email: "sophie.bernard@email.fr"
  },
  {
    id: "p4",
    firstName: "Pierre",
    lastName: "Leroy",
    dateOfBirth: "1965-05-30",
    phone: "06 45 67 89 01"
  },
  {
    id: "p5",
    firstName: "Isabelle",
    lastName: "Moreau",
    dateOfBirth: "1988-09-12",
    phone: "06 56 78 90 12",
    email: "isabelle.moreau@email.fr"
  },
  {
    id: "p6",
    firstName: "Thomas",
    lastName: "Petit",
    dateOfBirth: "1995-01-25",
    phone: "06 67 89 01 23"
  }
];

// Aujourd'hui : 5 février 2026
const today = new Date(2026, 1, 5); // Month is 0-indexed

export const mockAppointments: Appointment[] = [
  // Aujourd'hui
  {
    id: "a1",
    patientId: "p1",
    patient: mockPatients[0],
    date: new Date(today),
    startTime: "09:00",
    endTime: "09:30",
    type: "consultation",
    status: "validated",
    reason: "Consultation de suivi",
    notes: "Patient en bonne santé générale"
  },
  {
    id: "a2",
    patientId: "p2",
    patient: mockPatients[1],
    date: new Date(today),
    startTime: "10:00",
    endTime: "10:30",
    type: "consultation",
    status: "cancelled",
    reason: "Contrôle annuel",
    notes: "Annulé par le patient - raisons personnelles"
  },
  {
    id: "a3",
    patientId: "p3",
    patient: mockPatients[2],
    date: new Date(today),
    startTime: "11:00",
    endTime: "11:45",
    type: "prestation",
    status: "validated",
    reason: "Échographie abdominale"
  },
  {
    id: "a4",
    patientId: "p4",
    patient: mockPatients[3],
    date: new Date(today),
    startTime: "14:00",
    endTime: "14:30",
    type: "consultation",
    status: "validated",
    reason: "Résultats d'analyses"
  },
  {
    id: "a5",
    patientId: "p5",
    patient: mockPatients[4],
    date: new Date(today),
    startTime: "15:30",
    endTime: "16:00",
    type: "consultation",
    status: "validated",
    reason: "Première consultation"
  },
  
  // Demain
  {
    id: "a6",
    patientId: "p6",
    patient: mockPatients[5],
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
    startTime: "09:30",
    endTime: "10:00",
    type: "consultation",
    status: "validated",
    reason: "Consultation allergologie"
  },
  {
    id: "a7",
    patientId: "p1",
    patient: mockPatients[0],
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
    startTime: "11:00",
    endTime: "11:30",
    type: "prestation",
    status: "validated",
    reason: "ECG"
  },
  
  // Dans 3 jours
  {
    id: "a8",
    patientId: "p3",
    patient: mockPatients[2],
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3),
    startTime: "10:00",
    endTime: "10:30",
    type: "consultation",
    status: "validated",
    reason: "Suivi post-opératoire"
  },
  {
    id: "a9",
    patientId: "p2",
    patient: mockPatients[1],
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3),
    startTime: "14:30",
    endTime: "15:00",
    type: "consultation",
    status: "cancelled",
    reason: "Consultation dermatologie"
  },
  
  // Semaine prochaine
  {
    id: "a10",
    patientId: "p4",
    patient: mockPatients[3],
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7),
    startTime: "09:00",
    endTime: "09:30",
    type: "consultation",
    status: "validated",
    reason: "Contrôle tension"
  },
  {
    id: "a11",
    patientId: "p5",
    patient: mockPatients[4],
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7),
    startTime: "10:30",
    endTime: "11:15",
    type: "prestation",
    status: "validated",
    reason: "Infiltration"
  },
  
  // Mois prochain
  {
    id: "a12",
    patientId: "p6",
    patient: mockPatients[5],
    date: new Date(today.getFullYear(), today.getMonth() + 1, 10),
    startTime: "14:00",
    endTime: "14:30",
    type: "consultation",
    status: "validated",
    reason: "Bilan annuel"
  }
];
