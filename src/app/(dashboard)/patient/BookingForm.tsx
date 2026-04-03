"use client";

import { useTransition } from "react";
import { bookAppointment } from "./actions";

type Provider = {
  id: string;
  user: {
    name: string | null;
  };
  specialty: string | null;
};

export default function BookingForm({ providers }: { providers: Provider[] }) {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      try {
        await bookAppointment(formData);
        alert("Appointment booked successfully!");
      } catch (_err) {
        alert("Failed to book appointment");
      }
    });
  };

  return (
    <form action={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Select Provider</label>
        <select
          name="providerId"
          className="w-full bg-white/50 border border-white/80 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-200 text-sm shadow-inner"
          required
        >
          <option value="">-- Choose a Specialist --</option>
          {providers.map((p) => (
            <option key={p.id} value={p.id}>
              {p.user.name} ({p.specialty})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Date</label>
          <input
            type="date"
            name="date"
            required
            min={new Date().toISOString().split("T")[0]}
            className="w-full bg-white/50 border border-white/80 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-200 text-sm shadow-inner"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Time</label>
          <input
            type="time"
            name="time"
            required
            min="09:00"
            max="17:00"
            step="1800"
            className="w-full bg-white/50 border border-white/80 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-200 text-sm shadow-inner"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Notes (Optional)</label>
        <textarea
          name="notes"
          rows={3}
          placeholder="Anything you'd like to share..."
          className="w-full bg-white/50 border border-white/80 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-200 text-sm shadow-inner resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-purple-200 transition-all duration-200 transform active:scale-95 disabled:opacity-50 disabled:transform-none mt-2"
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </span>
        ) : "Confirm Appointment"}
      </button>
    </form>
  );
}
