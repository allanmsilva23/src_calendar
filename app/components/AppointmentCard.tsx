import { Appointment } from "../types";
import { Clock, User, FileText, X } from "lucide-react";

interface AppointmentCardProps {
  appointment: Appointment;
  onClick: () => void;
  variant?: "calendar" | "list";
}

export function AppointmentCard({ appointment, onClick, variant = "calendar" }: AppointmentCardProps) {
  const getBackgroundColor = () => {
    if (appointment.status === "cancelled") {
      return "bg-gray-100 border-gray-300";
    }
    if (appointment.type === "consultation") {
      return "bg-blue-50 border-blue-300";
    }
    return "bg-green-50 border-green-300";
  };

  const getTextColor = () => {
    if (appointment.status === "cancelled") {
      return "text-gray-600";
    }
    if (appointment.type === "consultation") {
      return "text-blue-900";
    }
    return "text-green-900";
  };

  const getBorderLeftColor = () => {
    if (appointment.status === "cancelled") {
      return "border-l-gray-500";
    }
    if (appointment.type === "consultation") {
      return "border-l-blue-600";
    }
    return "border-l-green-600";
  };

  if (variant === "list") {
    return (
      <div
        onClick={onClick}
        className={`p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow ${getBackgroundColor()} ${getBorderLeftColor()} border-l-4`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-900">
                {appointment.startTime} - {appointment.endTime}
              </span>
              <span className={`ml-2 px-2 py-0.5 text-xs font-medium rounded-full ${
                appointment.type === "consultation" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
              }`}>
                {appointment.type === "consultation" ? "Consultation" : "Prestation"}
              </span>
              {appointment.status === "cancelled" && (
                <span className="ml-1 px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-700 flex items-center gap-1">
                  <X className="w-3 h-3" />
                  Annulée
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mb-1">
              <User className="w-4 h-4 text-gray-500" />
              <span className={`font-medium ${getTextColor()}`}>
                {appointment.patient.firstName} {appointment.patient.lastName}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FileText className="w-4 h-4 text-gray-500" />
              <span>{appointment.reason}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`p-2 mb-1 border rounded cursor-pointer hover:shadow-sm transition-shadow ${getBackgroundColor()} ${getBorderLeftColor()} border-l-4`}
    >
      <div className="text-xs font-semibold mb-1 flex items-center gap-1 ${getTextColor()}">
        <span>{appointment.startTime}</span>
        {appointment.status === "cancelled" && (
          <X className="w-3 h-3 text-red-600" />
        )}
      </div>
      <div className={`text-sm font-medium ${getTextColor()} ${appointment.status === "cancelled" ? "line-through" : ""}`}>
        {appointment.patient.firstName} {appointment.patient.lastName}
      </div>
      <div className="text-xs text-gray-600 mt-0.5 truncate">
        {appointment.reason}
      </div>
    </div>
  );
}
