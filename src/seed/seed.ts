// src/seed/seed.ts 
import bcrypt from "bcrypt";
import { UserRole } from "../generated/prisma/client";
import { prisma } from "../config/prismaClient";
async function main() {
  console.log("Iniciando seed de usuarios...");

  const users = [
    {
      nombre: "Juan",
      apellidoPaterno: "Pérez",
      apellidoMaterno: "Gómez",
      cedula: "123456",
      usuario: "admin",
      contrasena: "1234",
      rol: UserRole.ADMIN,
    },
    {
      nombre: "María",
      apellidoPaterno: "Rodríguez",
      apellidoMaterno: "López",
      cedula: "234567",
      usuario: "maria",
      contrasena: "1234",
      rol: UserRole.USER,
    },
  ];

  for (const u of users) {
    const hashedPassword = await bcrypt.hash(u.contrasena, 10);

    await prisma.user.upsert({
      where: { usuario: u.usuario },
      update: {},
      create: {
        nombre: u.nombre,
        apellidoPaterno: u.apellidoPaterno,
        apellidoMaterno: u.apellidoMaterno,
        cedula: u.cedula,
        usuario: u.usuario,
        contrasena: hashedPassword,
        rol: u.rol,
      },
    });

    console.log(`Usuario ${u.usuario} procesado correctamente`);
  }

  console.log("Seed completado con éxito");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });