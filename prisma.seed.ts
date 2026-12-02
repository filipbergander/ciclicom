import {PrismaClient, Role} from "@prisma/client";
import {Logger} from "@nestjs/common";
import * as bcrypt from "bcryptjs";

// Logga meddelanden under seedning, olika färger beroende på om man lyckas eller inte
const logger = new Logger("Seed");

// skapar prisma instansen för att kunna lägga till initial data i databasen
const prisma = new PrismaClient();

 // Lägger till seedningsdatan genom prisma-metoden upsert, vilket skapar poster om de inte finns och uppdaterar dem om de redan finns.
async function main() {
   
    // Lägger till kategorier
    const lvgcyklar = await prisma.category.upsert({
        where: {name: "Landsvägscyklar"},
        update: {},
        create: {
            name: "Landsvägscyklar" },
    });

    const reservdelar = await prisma.category.upsert({
        where: {name: "Reservdelar"},
        update: {},
        create: {
            name: "Reservdelar" },
    });

    const tillbehor = await prisma.category.upsert({
        where: {name: "Tillbehör"},
        update: {},
        create: {
            name: "Tillbehör" },
    });

// Hashar lösenordet för användarna
const passwordHash = await bcrypt.hash("Rootmiun123!", 10);
// Lägger till användare med olika roller
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@ciclicom.se" },
    update: {},
    create: {
      name: "Anna Admin",
      email: "anna.admin@ciclicom.se",
      password_hash: passwordHash,
      role: Role.Admin,
    },
  });

  const lagerUser = await prisma.user.upsert({
    where: { email: "lager@ciclicom.se" },
    update: {},
    create: {
      name: "Lasse Lager",
      email: "lasse.lager@ciclicom.se",
      password_hash: passwordHash,
      role: Role.Lager,
    },
  });

  const kontorUser = await prisma.user.upsert({
    where: { email: "kontor@ciclicom.se" },
    update: {},
    create: {
      name: "Karin Kontor",
      email: "karin.kontor@ciclicom.se",
      password_hash: passwordHash,
      role: Role.Kontor,
    },
  });

  // Lägger till cykelprodukter
  await prisma.cyclingProduct.upsert({
    where: { articleNumber: "LAN-COL-001" },
    update: {},
    create: {
      articleNumber: "LAN-COL-001",
      name: "Colnago V4R",
      description: "Landsvägscykel med kolfiberram och elektronisk växling, storlek 56.",
      stock: 2,
      price: 34995.00,
      storageLocation: "A-01",
      supplier: "Colnago Italy",
      categoryId: lvgcyklar.id,
      updatedById: adminUser.id,
    },
  });

  await prisma.cyclingProduct.upsert({
    where: { articleNumber: "RES-SHI-001" },
    update: {},
    create: {
      articleNumber: "RES-SHI-001",
      name: "Shimano Deore Bakväxel 10-delad",
      description: "Slitstark bakväxel för MTB och trekkingcyklar.",
      stock: 34,
      price: 649.0,
      storageLocation: "A-02",
      supplier: "Shimano AB",
      categoryId: reservdelar.id,
      updatedById: lagerUser.id,
    },
  });

  await prisma.cyclingProduct.upsert({
    where: { articleNumber: "TIL-POC-001" },
    update: {},
    create: {
      articleNumber: "TIL-POC-001",
      name: "POC MIPS Cykelhjälm",
      description: "Ventilerad cykelhjälm med MIPS-rotationsskydd, storlek M.",
      stock: 19,
      price: 1799.0,
      storageLocation: "A-03",
      supplier: "POC Sports",
      categoryId: tillbehor.id,
      updatedById: kontorUser.id,
    },
  });
// Visar att seedningen är klar
logger.log("Seedning klar: 3 kategorier, 3 användare och 3 produkter inlagda i databasen.");
}

main()
// Visar eventuella fel och avslutar processen om något skulle gå fel
  .catch((e) => {
    console.error("Fel vid seedning:", e);
    process.exit(1);
  })
  // Disconnectar från databasen när seedningen är klar eller om ett fel uppstår
  .finally(async () => {
    await prisma.$disconnect();
  });