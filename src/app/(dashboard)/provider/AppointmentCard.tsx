"use client";

import { useTransition, useState } from "react";
import { completeAppointment, addConsultationNote } from "./actions";

type ConsultationNote = {
  notes: string;
  prescription: string | null;
} | null;

type Appointment = {
  id: string;
  date: Date;
  status: string;
  notes: string | null;
  patient: {
    user: { name: string | null };
    records: { id: string; notes: string | null; date: Date; prescription: string | null }[];
  };
  consultationNote: ConsultationNote;
};

export default function AppointmentCard({ apt }: { apt: Appointment }) {
  const [isPending, startTransition] = useTransition();
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleComplete = () => {
    startTransition(async () => {
      await completeAppointment(apt.id);
    });
  };

  const handleNote = (formData: FormData) => {
    startTransition(async () => {
      await addConsultationNote(formData);
      setShowNoteForm(false);
    });
  };

  const isCompleted = apt.status === "COMPLETED";

  return (
    <div className={`bg-white rounded-xl border p-5 shadow-sm transition-all ${isCompleted ? "border-green-200" : "border-gray-100"}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-gray-800">{apt.patient.user.name ?? "Unknown Patient"}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date(apt.date).toLocaleDateString()} at{" "}
            {new Date(apt.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
          isCompleted ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700"
        }`}>
          {apt.status}
        </span>
      </div>

      {/* Consultation Note (if exists) */}
      {apt.consultationNote && (
        <div className="bg-blue-50 rounded-lg p-3 mb-3 text-sm">
          <p className="font-medium text-blue-700 mb-1">Consultation Note</p>
          <p className="text-gray-700">{apt.consultationNote.notes}</p>
          {apt.consultationNote.prescription && (
            <p className="text-gray-600 mt-1"><span className="font-medium">Rx:</span> {apt.consultationNote.prescription}</p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 flex-wrap mt-3">
        {!isCompleted && (
          <button
            onClick={handleComplete}
            disabled={isPending}
            className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition-all disabled:opacity-50"
          >
            {isPending ? "Saving..." : "Mark Complete"}
          </button>
        )}
        {isCompleted && !apt.consultationNote && (
          <button
            onClick={() => setShowNoteForm(!showNoteForm)}
            className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg transition-all"
          >
            Add Note
          </button>
        )}
        {apt.consultationNote && (
          <button
            onClick={() => setShowNoteForm(!showNoteForm)}
            className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-lg transition-all"
          >
            Edit Note
          </button>
        )}
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="text-xs bg-pink-50 hover:bg-pink-100 text-pink-700 px-3 py-1.5 rounded-lg transition-all"
        >
          {showHistory ? "Hide History" : `View History (${apt.patient.records.length})`}
        </button>
      </div>

      {/* Consultation Note Form */}
      {showNoteForm && (
        <form action={handleNote} className="mt-4 space-y-3 border-t pt-4">
          <input type="hidden" name="appointmentId" value={apt.id} />
          <div>
            <label className="block text-xs text-gray-600 mb-1">Consultation Notes *</label>
            <textarea
              name="notes"
              required
              rows={3}
              defaultValue={apt.consultationNote?.notes ?? ""}
              className="w-full text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Prescription (optional)</label>
            <textarea
              name="prescription"
              rows={2}
              defaultValue={apt.consultationNote?.prescription ?? ""}
              className="w-full text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isPending}
              className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg transition-all disabled:opacity-50"
            >
              {isPending ? "Saving..." : "Save Note"}
            </button>
            <button type="button" onClick={() => setShowNoteForm(false)} className="text-xs text-gray-500 hover:underline">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Patient History */}
      {showHistory && (
        <div className="mt-4 border-t pt-4 space-y-2">
          <p className="text-xs font-semibold text-pink-700 mb-2">Medical History</p>
          {apt.patient.records.length === 0 ? (
            <p className="text-xs text-gray-400">No records found.</p>
          ) : (
            apt.patient.records.map((rec) => (
              <div key={rec.id} className="bg-pink-50 rounded-lg p-3 text-xs">
                <p className="text-gray-400 mb-1">{new Date(rec.date).toLocaleDateString()}</p>
                <p className="text-gray-700">{rec.notes}</p>
                {rec.prescription && <p className="text-gray-600 mt-1"><span className="font-medium">Rx:</span> {rec.prescription}</p>}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
