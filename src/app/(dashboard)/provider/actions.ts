"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function completeAppointment(appointmentId: string) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "PROVIDER") {
    throw new Error("Unauthorized");
  }

  await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: "COMPLETED" },
  });

  revalidatePath("/provider");
}

export async function addConsultationNote(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "PROVIDER") {
    throw new Error("Unauthorized");
  }

  const appointmentId = formData.get("appointmentId") as string;
  const notes = formData.get("notes") as string;
  const prescription = formData.get("prescription") as string;

  if (!appointmentId || !notes) {
    throw new Error("Missing required fields");
  }

  await prisma.consultationNote.upsert({
    where: { appointmentId },
    update: { notes, prescription: prescription || null },
    create: { appointmentId, notes, prescription: prescription || null },
  });

  revalidatePath("/provider");
}
