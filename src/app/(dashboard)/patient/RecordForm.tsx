"use client";

import { useTransition, useRef } from "react";
import { addMedicalRecord } from "./actions";

export default function RecordForm() {
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      try {
        await addMedicalRecord(formData);
        alert("Record added successfully!");
        formRef.current?.reset();
      } catch (_err) {
        alert("Failed to add record");
      }
    });
  };

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">Upload Details or Notes</label>
        <textarea
          name="notes"
          required
          rows={3}
          placeholder="E.g., Past medical history, allergies..."
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-4 rounded-lg transition-all text-sm disabled:opacity-50"
      >
        {isPending ? "Adding..." : "Add Record"}
      </button>
    </form>
  );
}
