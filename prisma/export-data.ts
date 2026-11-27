
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";

const prisma = new PrismaClient();

async function main() {
  const profiles = await prisma.profile.findMany();
  const swipes = await prisma.swipe.findMany();
  const matches = await prisma.match.findMany();

  const backup = {
    profiles,
    swipes,
    matches,
  };

  fs.writeFileSync(
    "migration-backup.json",
    JSON.stringify(backup, null, 2)
  );

  console.log("Export completed:");
  console.log("Profiles:", profiles.length);
  console.log("Swipes:", swipes.length);
  console.log("Matches:", matches.length);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
