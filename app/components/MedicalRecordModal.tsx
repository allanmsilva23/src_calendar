import { Patient } from "../types";
import { X, User, Calendar, Phone, Mail, FileText, Activity, Pill, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { mockPatients } from "../data/mockData";

interface MedicalRecordModalProps {
  patientId: string | null;
  onClose: () => void;
}

// Données médicales simulées
const getMockMedicalHistory = (patientId: string) => {
  return {
    allergies: ["Pénicilline", "Pollen"],
    chronicConditions: ["Hypertension"],
    currentMedications: [
      { name: "Lisinopril", dosage: "10mg", frequency: "1x/jour" },
      { name: "Aspirine", dosage: "100mg", frequency: "1x/jour" }
    ],
    recentVisits: [
      {
        date: new Date(2026, 0, 15),
        reason: "Contrôle tension artérielle",
        diagnosis: "TA stable à 130/85",
        notes: "Continuer traitement actuel"
      },
      {
        date: new Date(2025, 11, 10),
        reason: "Grippe",
        diagnosis: "Syndrome grippal",
        notes: "Repos et paracétamol prescrit"
      },
      {
        date: new Date(2025, 10, 5),
        reason: "Bilan annuel",
        diagnosis: "État général satisfaisant",
        notes: "Analyses sanguines normales"
      }
    ],
    vaccinations: [
      { name: "Grippe", date: new Date(2025, 9, 20) },
      { name: "Tétanos", date: new Date(2024, 3, 12) }
    ]
  };
};

export function MedicalRecordModal({ patientId, onClose }: MedicalRecordModalProps) {
  if (!patientId) return null;

  const patient = mockPatients.find((p) => p.id === patientId);
  if (!patient) return null;

  const medicalHistory = getMockMedicalHistory(patientId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-blue-600 text-white">
          <div>
            <h2 className="text-2xl font-semibold">Dossier Médical</h2>
            <p className="text-blue-100 mt-1">
              {patient.firstName} {patient.lastName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Informations patient */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Informations personnelles
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Date de naissance</p>
                <p className="font-medium text-gray-900">
                  {format(new Date(patient.dateOfBirth), "d MMMM yyyy", { locale: fr })}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Téléphone</p>
                <p className="font-medium text-gray-900">{patient.phone}</p>
              </div>
              {patient.email && (
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{patient.email}</p>
                </div>
              )}
            </div>
          </div>

          {/* Allergies */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              Allergies
            </h3>
            <div className="flex flex-wrap gap-2">
              {medicalHistory.allergies.map((allergy, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-full text-sm font-medium"
                >
                  {allergy}
                </span>
              ))}
            </div>
          </div>

          {/* Conditions chroniques */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Activity className="w-5 h-5 text-orange-600" />
              Conditions chroniques
            </h3>
            <div className="flex flex-wrap gap-2">
              {medicalHistory.chronicConditions.map((condition, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-orange-50 text-orange-700 border border-orange-200 rounded-full text-sm font-medium"
                >
                  {condition}
                </span>
              ))}
            </div>
          </div>

          {/* Médicaments actuels */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Pill className="w-5 h-5 text-purple-600" />
              Médicaments actuels
            </h3>
            <div className="space-y-2">
              {medicalHistory.currentMedications.map((med, index) => (
                <div
                  key={index}
                  className="p-3 bg-purple-50 border border-purple-200 rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-purple-900">{med.name}</span>
                    <span className="text-sm text-purple-700">{med.frequency}</span>
                  </div>
                  <p className="text-sm text-purple-600 mt-1">{med.dosage}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Historique des visites */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Historique des consultations
            </h3>
            <div className="space-y-3">
              {medicalHistory.recentVisits.map((visit, index) => (
                <div
                  key={index}
                  className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-blue-900">{visit.reason}</p>
                      <p className="text-sm text-blue-600">
                        {format(visit.date, "d MMMM yyyy", { locale: fr })}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="text-blue-900">
                      <span className="font-medium">Diagnostic :</span> {visit.diagnosis}
                    </p>
                    <p className="text-blue-800">
                      <span className="font-medium">Notes :</span> {visit.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vaccinations */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              Vaccinations
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {medicalHistory.vaccinations.map((vaccination, index) => (
                <div
                  key={index}
                  className="p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <p className="font-medium text-green-900">{vaccination.name}</p>
                  <p className="text-sm text-green-600">
                    {format(vaccination.date, "d MMMM yyyy", { locale: fr })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
