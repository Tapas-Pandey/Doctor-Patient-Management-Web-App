"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function bookAppointment(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "PATIENT") {
    throw new Error("Unauthorized");
  }

  const providerId = formData.get("providerId") as string;
  const dateString = formData.get("date") as string;
  const timeString = formData.get("time") as string;
  const notes = formData.get("notes") as string;

  if (!providerId || !dateString || !timeString) {
    throw new Error("Missing required fields");
  }

  const dateTime = new Date(`${dateString}T${timeString}:00`);

  // Ensure PatientProfile exists
  let patientProfile = await prisma.patientProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!patientProfile) {
    patientProfile = await prisma.patientProfile.create({
      data: { userId: session.user.id },
    });
  }

  await prisma.appointment.create({
    data: {
      patientId: patientProfile.id,
      providerId: providerId,
      date: dateTime,
      status: "SCHEDULED",
      notes: notes || null,
    },
  });

  revalidatePath("/patient");
}

export async function addMedicalRecord(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "PATIENT") {
    throw new Error("Unauthorized");
  }

  const notes = formData.get("notes") as string;

  if (!notes) {
    throw new Error("Missing required fields");
  }

  // Ensure PatientProfile exists
  let patientProfile = await prisma.patientProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!patientProfile) {
    patientProfile = await prisma.patientProfile.create({
      data: { userId: session.user.id },
    });
  }

  await prisma.medicalRecord.create({
    data: {
      patientId: patientProfile.id,
      notes: notes,
    },
  });

  revalidatePath("/patient");
}
