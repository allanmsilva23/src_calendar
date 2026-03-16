import { Appointment } from "../types";
import { X, Calendar, Clock, User, Phone, Mail, FileText, AlertCircle } from "lucide-react";
import { format, differenceInHours } from "date-fns";
import { fr } from "date-fns/locale";

interface AppointmentDetailModalProps {
  appointment: Appointment | null;
  onClose: () => void;
  onCancel: (appointment: Appointment) => void;
  onScheduleNew: (patient: Appointment["patient"]) => void;
  onSearchMedicalRecord: (patientId: string) => void;
}

export function AppointmentDetailModal({
  appointment,
  onClose,
  onCancel,
  onScheduleNew,
  onSearchMedicalRecord
}: AppointmentDetailModalProps) {
  if (!appointment) return null;

  const now = new Date(2026, 1, 5, 14, 0); // 5 février 2026, 14:00
  const appointmentDateTime = new Date(appointment.date);
  const hoursUntilAppointment = differenceInHours(appointmentDateTime, now);
  const canCancel = hoursUntilAppointment > 48 && appointment.status === "validated";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Détails de la consultation</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Statut */}
          {appointment.status === "cancelled" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-medium text-red-900">Consultation annulée</p>
                {appointment.notes && (
                  <p className="text-sm text-red-700 mt-1">{appointment.notes}</p>
                )}
              </div>
            </div>
          )}

          {/* Type et statut */}
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${
              appointment.type === "consultation" 
                ? "bg-blue-100 text-blue-700" 
                : "bg-green-100 text-green-700"
            }`}>
              {appointment.type === "consultation" ? "Consultation" : "Prestation"}
            </span>
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${
              appointment.status === "validated" 
                ? "bg-green-100 text-green-700" 
                : "bg-red-100 text-red-700"
            }`}>
              {appointment.status === "validated" ? "Validée" : "Annulée"}
            </span>
          </div>

          {/* Date et heure */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <Calendar className="w-5 h-5 text-gray-400" />
              <span className="font-medium">
                {format(appointment.date, "EEEE d MMMM yyyy", { locale: fr })}
              </span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <Clock className="w-5 h-5 text-gray-400" />
              <span className="font-medium">
                {appointment.startTime} - {appointment.endTime}
              </span>
            </div>
          </div>

          {/* Informations patient */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-gray-900 mb-3">Informations patient</h3>
            <div className="flex items-center gap-3 text-gray-700">
              <User className="w-5 h-5 text-gray-400" />
              <span>
                {appointment.patient.firstName} {appointment.patient.lastName}
              </span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <Phone className="w-5 h-5 text-gray-400" />
              <span>{appointment.patient.phone}</span>
            </div>
            {appointment.patient.email && (
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-gray-400" />
                <span>{appointment.patient.email}</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-gray-700 text-sm">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>Né(e) le {format(new Date(appointment.patient.dateOfBirth), "d MMMM yyyy", { locale: fr })}</span>
            </div>
          </div>

          {/* Motif */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-400" />
              <h3 className="font-semibold text-gray-900">Motif</h3>
            </div>
            <p className="text-gray-700 pl-7">{appointment.reason}</p>
          </div>

          {/* Notes */}
          {appointment.notes && appointment.status === "validated" && (
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900">Notes</h3>
              <p className="text-gray-700 bg-yellow-50 p-3 rounded-lg">{appointment.notes}</p>
            </div>
          )}

          {/* Avertissement annulation */}
          {!canCancel && appointment.status === "validated" && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-amber-900">Annulation non autorisée</p>
                <p className="text-amber-700 mt-1">
                  L'annulation n'est possible que pour les consultations à plus de 48h.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={() => onSearchMedicalRecord(appointment.patient.id)}
            className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
          >
            Voir le dossier médical
          </button>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => onScheduleNew(appointment.patient)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-md transition-colors"
            >
              Planifier nouveau RDV
            </button>
            {canCancel && (
              <button
                onClick={() => onCancel(appointment)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
              >
                Annuler la consultation
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
