import { Appointment } from "../types";
import { startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameMonth, isSameDay, format } from "date-fns";
import { fr } from "date-fns/locale";

interface MonthViewProps {
  currentDate: Date;
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
  onDayClick: (date: Date) => void;
}

export function MonthView({ currentDate, appointments, onAppointmentClick, onDayClick }: MonthViewProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { locale: fr, weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { locale: fr, weekStartsOn: 1 });
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const getAppointmentsForDay = (day: Date) => {
    return appointments.filter((apt) => isSameDay(apt.date, day));
  };

  const isToday = (date: Date) => isSameDay(date, new Date(2026, 1, 5));

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-4">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Header des jours de la semaine */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {weekDays.map((day) => (
            <div key={day} className="p-3 text-center border-r border-gray-200 last:border-r-0 bg-gray-50">
              <div className="text-sm font-medium text-gray-700">{day}</div>
            </div>
          ))}
        </div>

        {/* Grille du calendrier */}
        <div className="grid grid-cols-7">
          {days.map((day, index) => {
            const dayAppointments = getAppointmentsForDay(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDate = isToday(day);

            return (
              <div
                key={day.toISOString()}
                className={`min-h-[120px] p-2 border-r border-b border-gray-200 ${
                  index % 7 === 6 ? "border-r-0" : ""
                } ${!isCurrentMonth ? "bg-gray-50" : "bg-white"} cursor-pointer hover:bg-gray-50 transition-colors`}
                onClick={() => onDayClick(day)}
              >
                <div className={`text-sm font-medium mb-1 ${
                  !isCurrentMonth ? "text-gray-400" : isTodayDate ? "text-white" : "text-gray-900"
                } ${
                  isTodayDate ? "bg-blue-600 rounded-full w-7 h-7 flex items-center justify-center" : ""
                }`}>
                  {format(day, "d")}
                </div>
                <div className="space-y-1">
                  {dayAppointments.slice(0, 3).map((apt) => {
                    const bgColor = apt.status === "cancelled" 
                      ? "bg-gray-200" 
                      : apt.type === "consultation" 
                      ? "bg-blue-500" 
                      : "bg-green-500";
                    
                    return (
                      <div
                        key={apt.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onAppointmentClick(apt);
                        }}
                        className={`px-2 py-1 rounded text-xs text-white truncate hover:opacity-80 ${bgColor} ${
                          apt.status === "cancelled" ? "line-through" : ""
                        }`}
                      >
                        {apt.startTime} {apt.patient.lastName}
                      </div>
                    );
                  })}
                  {dayAppointments.length > 3 && (
                    <div className="text-xs text-gray-500 pl-2">
                      +{dayAppointments.length - 3} autre{dayAppointments.length - 3 > 1 ? "s" : ""}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
