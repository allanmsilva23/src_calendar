import { CalendarView } from "../types";
import { ChevronLeft, ChevronRight, Calendar, Users } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface CalendarHeaderProps {
  currentDate: Date;
  view: CalendarView;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;
}

export function CalendarHeader({
  currentDate,
  view,
  onDateChange,
  onViewChange
}: CalendarHeaderProps) {
  const handlePrevious = () => {
    const newDate = new Date(currentDate);
    if (view === "day") {
      newDate.setDate(newDate.getDate() - 1);
    } else if (view === "week") {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    onDateChange(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (view === "day") {
      newDate.setDate(newDate.getDate() + 1);
    } else if (view === "week") {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    onDateChange(newDate);
  };

  const handleToday = () => {
    onDateChange(new Date(2026, 1, 5)); // 5 février 2026
  };

  const getDateTitle = () => {
    if (view === "day") {
      return format(currentDate, "EEEE d MMMM yyyy", { locale: fr });
    } else if (view === "week") {
      return `Semaine ${format(currentDate, "w", { locale: fr })} - ${format(currentDate, "MMMM yyyy", { locale: fr })}`;
    } else {
      return format(currentDate, "MMMM yyyy", { locale: fr });
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-semibold text-gray-900">Planning Médical</h1>
          </div>
          
          <button
            onClick={handleToday}
            className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Aujourd'hui
          </button>
          
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevious}
              className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <h2 className="text-lg font-medium text-gray-900 capitalize">
            {getDateTitle()}
          </h2>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewChange("day")}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
              view === "day"
                ? "bg-blue-600 text-white"
                : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Jour
          </button>
          <button
            onClick={() => onViewChange("week")}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
              view === "week"
                ? "bg-blue-600 text-white"
                : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Semaine
          </button>
          <button
            onClick={() => onViewChange("month")}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
              view === "month"
                ? "bg-blue-600 text-white"
                : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Mois
          </button>
        </div>
      </div>
    </div>
  );
}
