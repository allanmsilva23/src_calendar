import { Appointment } from "../types";
import { AppointmentCard } from "./AppointmentCard";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface AppointmentListProps {
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
}

export function AppointmentList({ appointments, onAppointmentClick }: AppointmentListProps) {
  // Grouper les rendez-vous par date
  const groupedAppointments = appointments.reduce((groups, appointment) => {
    const dateKey = format(appointment.date, "yyyy-MM-dd");
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(appointment);
    return groups;
  }, {} as Record<string, Appointment[]>);

  // Trier les dates
  const sortedDates = Object.keys(groupedAppointments).sort();

  if (appointments.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <div className="text-center">
          <p className="text-lg">Aucun rendez-vous trouvé</p>
          <p className="text-sm mt-2">Essayez de modifier les filtres</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-4">
      <div className="space-y-6">
        {sortedDates.map((dateKey) => {
          const dateAppointments = groupedAppointments[dateKey];
          const date = dateAppointments[0].date;
          
          return (
            <div key={dateKey}>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 capitalize sticky top-0 bg-gray-50 py-2">
                {format(date, "EEEE d MMMM yyyy", { locale: fr })}
              </h3>
              <div className="space-y-2">
                {dateAppointments
                  .sort((a, b) => a.startTime.localeCompare(b.startTime))
                  .map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      onClick={() => onAppointmentClick(appointment)}
                      variant="list"
                    />
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
