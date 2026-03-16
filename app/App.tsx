import { useState } from "react";
import { CalendarView, Appointment, AppointmentType, AppointmentStatus, Patient } from "./types";
import { mockAppointments } from "./data/mockData";
import { CalendarHeader } from "./components/CalendarHeader";
import { DayView } from "./components/DayView";
import { WeekView } from "./components/WeekView";
import { MonthView } from "./components/MonthView";
import { AppointmentFilters } from "./components/AppointmentFilters";
import { AppointmentList } from "./components/AppointmentList";
import { AppointmentDetailModal } from "./components/AppointmentDetailModal";
import { NewAppointmentModal } from "./components/NewAppointmentModal";
import { MedicalRecordModal } from "./components/MedicalRecordModal";
import { CalendarLegend } from "./components/CalendarLegend";
import { isSameDay } from "date-fns";
import { List, CalendarDays } from "lucide-react";

function App() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 5)); // 5 février 2026
  const [view, setView] = useState<CalendarView>("week");
  const [showListView, setShowListView] = useState(false);
  
  // Filtres
  const [selectedType, setSelectedType] = useState<AppointmentType | "all">("all");
  const [selectedStatus, setSelectedStatus] = useState<AppointmentStatus | "all">("all");
  const [showOnlyToday, setShowOnlyToday] = useState(false);
  const [showOnlyCancelledToday, setShowOnlyCancelledToday] = useState(false);
  
  // Modals
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [newAppointmentPatient, setNewAppointmentPatient] = useState<Patient | null>(null);
  const [medicalRecordPatientId, setMedicalRecordPatientId] = useState<string | null>(null);
  
  // Gestion des données (simulé)
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  // Filtrage des rendez-vous
  const filteredAppointments = appointments.filter((apt) => {
    // Filtre par type
    if (selectedType !== "all" && apt.type !== selectedType) return false;
    
    // Filtre par statut
    if (selectedStatus !== "all" && apt.status !== selectedStatus) return false;
    
    // Filtre consultations du jour
    if (showOnlyToday) {
      if (!isSameDay(apt.date, new Date(2026, 1, 5)) || apt.type !== "consultation") {
        return false;
      }
    }
    
    // Filtre annulations du jour
    if (showOnlyCancelledToday) {
      if (!isSameDay(apt.date, new Date(2026, 1, 5)) || apt.status !== "cancelled") {
        return false;
      }
    }
    
    return true;
  });

  const handleCancelAppointment = (appointment: Appointment) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointment.id
          ? { ...apt, status: "cancelled" as AppointmentStatus, notes: "Annulé par le médecin" }
          : apt
      )
    );
    setSelectedAppointment(null);
  };

  const handleCreateAppointment = (data: {
    patient: Patient;
    date: string;
    startTime: string;
    endTime: string;
    type: AppointmentType;
    reason: string;
  }) => {
    const newAppointment: Appointment = {
      id: `a${appointments.length + 1}`,
      patientId: data.patient.id,
      patient: data.patient,
      date: new Date(data.date),
      startTime: data.startTime,
      endTime: data.endTime,
      type: data.type,
      status: "validated",
      reason: data.reason
    };
    
    setAppointments((prev) => [...prev, newAppointment]);
  };

  const handleDayClick = (date: Date) => {
    setCurrentDate(date);
    setView("day");
  };

  const handleToggleTodayOnly = () => {
    setShowOnlyToday(!showOnlyToday);
    setShowOnlyCancelledToday(false);
  };

  const handleToggleCancelledTodayOnly = () => {
    setShowOnlyCancelledToday(!showOnlyCancelledToday);
    setShowOnlyToday(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onDateChange={setCurrentDate}
        onViewChange={setView}
      />
      
      <AppointmentFilters
        selectedType={selectedType}
        selectedStatus={selectedStatus}
        showOnlyToday={showOnlyToday}
        showOnlyCancelledToday={showOnlyCancelledToday}
        onTypeChange={setSelectedType}
        onStatusChange={setSelectedStatus}
        onToggleTodayOnly={handleToggleTodayOnly}
        onToggleCancelledTodayOnly={handleToggleCancelledTodayOnly}
      />

      {/* Toggle View Button */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex justify-end">
        <button
          onClick={() => setShowListView(!showListView)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-md transition-colors"
        >
          {showListView ? (
            <>
              <CalendarDays className="w-4 h-4" />
              Vue calendrier
            </>
          ) : (
            <>
              <List className="w-4 h-4" />
              Vue liste
            </>
          )}
        </button>
      </div>

      {/* Main Content */}
      {showListView ? (
        <AppointmentList
          appointments={filteredAppointments}
          onAppointmentClick={setSelectedAppointment}
        />
      ) : (
        <>
          {view === "day" && (
            <DayView
              currentDate={currentDate}
              appointments={filteredAppointments}
              onAppointmentClick={setSelectedAppointment}
            />
          )}
          {view === "week" && (
            <WeekView
              currentDate={currentDate}
              appointments={filteredAppointments}
              onAppointmentClick={setSelectedAppointment}
            />
          )}
          {view === "month" && (
            <MonthView
              currentDate={currentDate}
              appointments={filteredAppointments}
              onAppointmentClick={setSelectedAppointment}
              onDayClick={handleDayClick}
            />
          )}
        </>
      )}

      <CalendarLegend />

      {/* Modals */}
      <AppointmentDetailModal
        appointment={selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
        onCancel={handleCancelAppointment}
        onScheduleNew={(patient) => {
          setNewAppointmentPatient(patient);
          setSelectedAppointment(null);
        }}
        onSearchMedicalRecord={(patientId) => {
          setMedicalRecordPatientId(patientId);
          setSelectedAppointment(null);
        }}
      />

      <NewAppointmentModal
        patient={newAppointmentPatient}
        onClose={() => setNewAppointmentPatient(null)}
        onSave={handleCreateAppointment}
      />

      <MedicalRecordModal
        patientId={medicalRecordPatientId}
        onClose={() => setMedicalRecordPatientId(null)}
      />
    </div>
  );
}

export default App;
