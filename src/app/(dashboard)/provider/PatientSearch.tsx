"use client";

import { useState } from "react";

type Patient = {
  id: string;
  user: { name: string | null; email: string };
  records: { id: string; notes: string | null; date: Date; prescription: string | null }[];
};

export default function PatientSearch({ patients }: { patients: Patient[] }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Patient | null>(null);

  const filtered = patients.filter((p) =>
    (p.user.name ?? "").toLowerCase().includes(query.toLowerCase()) ||
    p.user.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or email..."
        value={query}
        onChange={(e) => { setQuery(e.target.value); setSelected(null); }}
        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3"
      />

      {query && !selected && (
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {filtered.length === 0 && (
            <p className="text-xs text-gray-400 px-1">No patients found.</p>
          )}
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p)}
              className="w-full text-left px-3 py-2 rounded-lg bg-gray-50 hover:bg-purple-50 text-sm text-gray-700 border border-gray-100 transition-all"
            >
              <span className="font-medium">{p.user.name ?? "Unnamed"}</span>
              <span className="text-gray-400 ml-2 text-xs">{p.user.email}</span>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="mt-2">
          <div className="flex justify-between items-center mb-3">
            <p className="font-semibold text-gray-800">{selected.user.name}</p>
            <button onClick={() => setSelected(null)} className="text-xs text-gray-400 hover:underline">
              ← Back
            </button>
          </div>
          <p className="text-xs font-medium text-pink-700 mb-2">Medical History ({selected.records.length} records)</p>
          {selected.records.length === 0 ? (
            <p className="text-xs text-gray-400">No records on file.</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {selected.records.map((rec) => (
                <div key={rec.id} className="bg-pink-50 rounded-lg p-3 text-xs">
                  <p className="text-gray-400 mb-1">{new Date(rec.date).toLocaleDateString()}</p>
                  <p className="text-gray-700 whitespace-pre-wrap">{rec.notes}</p>
                  {rec.prescription && <p className="text-gray-600 mt-1"><span className="font-medium">Rx:</span> {rec.prescription}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
