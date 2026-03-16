import { Appointment } from "../types";
import { AppointmentCard } from "./AppointmentCard";
import { isSameDay } from "date-fns";

interface DayViewProps {
  currentDate: Date;
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
}

export function DayView({ currentDate, appointments, onAppointmentClick }: DayViewProps) {
  const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8h à 19h
  
  const dayAppointments = appointments.filter((apt) =>
    isSameDay(apt.date, currentDate)
  );

  const getAppointmentsForHour = (hour: number) => {
    return dayAppointments.filter((apt) => {
      const startHour = parseInt(apt.startTime.split(":")[0]);
      return startHour === hour;
    });
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      <div className="p-4">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {hours.map((hour) => {
            const hourAppointments = getAppointmentsForHour(hour);
            return (
              <div
                key={hour}
                className="flex border-b border-gray-200 last:border-b-0"
              >
                <div className="w-20 flex-shrink-0 p-3 border-r border-gray-200 bg-gray-50">
                  <div className="text-sm font-medium text-gray-700">
                    {hour.toString().padStart(2, "0")}:00
                  </div>
                </div>
                <div className="flex-1 p-3 min-h-[80px]">
                  {hourAppointments.map((apt) => (
                    <AppointmentCard
                      key={apt.id}
                      appointment={apt}
                      onClick={() => onAppointmentClick(apt)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
