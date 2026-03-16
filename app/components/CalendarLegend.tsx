import { CheckCircle, XCircle, Activity } from "lucide-react";

export function CalendarLegend() {
  return (
    <div className="bg-white border-t border-gray-200 px-6 py-3">
      <div className="flex items-center justify-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded border border-blue-600"></div>
          <span className="text-sm text-gray-700">Consultation validée</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-200 rounded border border-gray-300"></div>
          <span className="text-sm text-gray-700">Consultation annulée</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded border border-green-600"></div>
          <span className="text-sm text-gray-700">Prestation</span>
        </div>
      </div>
    </div>
  );
}
