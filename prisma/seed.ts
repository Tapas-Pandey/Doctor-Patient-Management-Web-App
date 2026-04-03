import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 10);

  // Upsert Admin
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "System Admin",
      role: "ADMIN",
      password,
    },
  });

  // Upsert Providers
  await prisma.user.upsert({
    where: { email: "dr.smith@example.com" },
    update: {},
    create: {
      email: "dr.smith@example.com",
      name: "Dr. Alice Smith",
      role: "PROVIDER",
      password,
      providerProfile: {
        create: {
          specialty: "General Practice",
          licenseNumber: "MED-123456",
          phone: "555-0101",
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "dr.jones@example.com" },
    update: {},
    create: {
      email: "dr.jones@example.com",
      name: "Dr. Robert Jones",
      role: "PROVIDER",
      password,
      providerProfile: {
        create: {
          specialty: "Cardiology",
          licenseNumber: "MED-654321",
          phone: "555-0102",
        },
      },
    },
  });

  console.log("Seeding complete🚀");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
