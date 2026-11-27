
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";

const prisma = new PrismaClient();

async function main() {
  const backup = JSON.parse(
    fs.readFileSync("migration-backup.json", "utf-8")
  );

  const { profiles, swipes, matches } = backup;

  if (
    profiles.length !== 31 ||
    swipes.length !== 16 ||
    matches.length !== 8
  ) {
    throw new Error("Backup counts do not match expected values.");
  }

  await prisma.$transaction(async (tx) => {
    const existingProfiles = await tx.profile.count();
    const existingSwipes = await tx.swipe.count();
    const existingMatches = await tx.match.count();

    if (existingProfiles || existingSwipes || existingMatches) {
      throw new Error(
        "Neon database is not empty. Import cancelled."
      );
    }

    await tx.profile.createMany({
      data: profiles.map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt),
      })),
    });

    await tx.swipe.createMany({
      data: swipes.map((s: any) => ({
        ...s,
        createdAt: new Date(s.createdAt),
      })),
    });

    await tx.match.createMany({
      data: matches.map((m: any) => ({
        ...m,
        createdAt: new Date(m.createdAt),
      })),
    });
  });

  console.log("Import successful!");
  console.log("Profiles:", await prisma.profile.count());
  console.log("Swipes:", await prisma.swipe.count());
  console.log("Matches:", await prisma.match.count());
}

main()
  .catch((error) => {
    console.error("Import failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
