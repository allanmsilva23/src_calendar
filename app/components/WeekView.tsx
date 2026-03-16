import { Appointment } from "../types";
import { AppointmentCard } from "./AppointmentCard";
import { startOfWeek, addDays, isSameDay, format } from "date-fns";
import { fr } from "date-fns/locale";

interface WeekViewProps {
  currentDate: Date;
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
}

export function WeekView({ currentDate, appointments, onAppointmentClick }: WeekViewProps) {
  const weekStart = startOfWeek(currentDate, { locale: fr, weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8h à 19h

  const getAppointmentsForDayAndHour = (day: Date, hour: number) => {
    return appointments.filter((apt) => {
      const startHour = parseInt(apt.startTime.split(":")[0]);
      return isSameDay(apt.date, day) && startHour === hour;
    });
  };

  const isToday = (date: Date) => isSameDay(date, new Date(2026, 1, 5));

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      <div className="p-4">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* Header avec les jours */}
          <div className="flex border-b border-gray-200 sticky top-0 bg-white z-10">
            <div className="w-20 flex-shrink-0 p-3 border-r border-gray-200 bg-gray-50"></div>
            {weekDays.map((day) => (
              <div
                key={day.toISOString()}
                className={`flex-1 p-3 text-center border-r border-gray-200 last:border-r-0 ${
                  isToday(day) ? "bg-blue-50" : ""
                }`}
              >
                <div className={`text-sm font-medium ${isToday(day) ? "text-blue-600" : "text-gray-700"}`}>
                  {format(day, "EEE", { locale: fr })}
                </div>
                <div className={`text-lg font-semibold ${isToday(day) ? "text-blue-600" : "text-gray-900"} ${
                  isToday(day) ? "bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mt-1" : ""
                }`}>
                  {format(day, "d")}
                </div>
              </div>
            ))}
          </div>

          {/* Grille horaire */}
          {hours.map((hour) => (
            <div key={hour} className="flex border-b border-gray-200 last:border-b-0">
              <div className="w-20 flex-shrink-0 p-3 border-r border-gray-200 bg-gray-50">
                <div className="text-sm font-medium text-gray-700">
                  {hour.toString().padStart(2, "0")}:00
                </div>
              </div>
              {weekDays.map((day) => {
                const dayHourAppointments = getAppointmentsForDayAndHour(day, hour);
                return (
                  <div
                    key={day.toISOString()}
                    className={`flex-1 p-2 border-r border-gray-200 last:border-r-0 min-h-[70px] ${
                      isToday(day) ? "bg-blue-50/30" : ""
                    }`}
                  >
                    {dayHourAppointments.map((apt) => (
                      <AppointmentCard
                        key={apt.id}
                        appointment={apt}
                        onClick={() => onAppointmentClick(apt)}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
