import { AppointmentType, AppointmentStatus } from "../types";
import { Calendar, Filter } from "lucide-react";

interface AppointmentFiltersProps {
  selectedType: AppointmentType | "all";
  selectedStatus: AppointmentStatus | "all";
  showOnlyToday: boolean;
  showOnlyCancelledToday: boolean;
  onTypeChange: (type: AppointmentType | "all") => void;
  onStatusChange: (status: AppointmentStatus | "all") => void;
  onToggleTodayOnly: () => void;
  onToggleCancelledTodayOnly: () => void;
}

export function AppointmentFilters({
  selectedType,
  selectedStatus,
  showOnlyToday,
  showOnlyCancelledToday,
  onTypeChange,
  onStatusChange,
  onToggleTodayOnly,
  onToggleCancelledTodayOnly
}: AppointmentFiltersProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filtres :</span>
        </div>

        {/* Filtre par type */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Type :</label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value as AppointmentType | "all")}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous</option>
            <option value="consultation">Consultation</option>
            <option value="prestation">Prestation</option>
          </select>
        </div>

        {/* Filtre par statut */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Statut :</label>
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as AppointmentStatus | "all")}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous</option>
            <option value="validated">Validée</option>
            <option value="cancelled">Annulée</option>
          </select>
        </div>

        <div className="h-6 w-px bg-gray-300"></div>

        {/* Filtres rapides */}
        <button
          onClick={onToggleTodayOnly}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            showOnlyToday
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <Calendar className="w-4 h-4 inline mr-1" />
          Consultations du jour
        </button>

        <button
          onClick={onToggleCancelledTodayOnly}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            showOnlyCancelledToday
              ? "bg-red-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Annulations du jour
        </button>
      </div>
    </div>
  );
}
