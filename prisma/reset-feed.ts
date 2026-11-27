//only a testing utility to reset the feed for a user, deleting all outgoing swipes that are not part of an existing match
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const currentUserId = "current-user";

  const matches = await prisma.match.findMany({
    where: {
      OR: [
        { profileAId: currentUserId },
        { profileBId: currentUserId },
      ],
    },
    select: {
      profileAId: true,
      profileBId: true,
    },
  });

  const matchedProfileIds = matches.map((match) =>
    match.profileAId === currentUserId
      ? match.profileBId
      : match.profileAId
  );

  const result = await prisma.swipe.deleteMany({
    where: {
      fromProfileId: currentUserId,
      ...(matchedProfileIds.length > 0
        ? { toProfileId: { notIn: matchedProfileIds } }
        : {}),
    },
  });

  console.log(`Reset ${result.count} outgoing swipes.`);
  console.log(`Preserved ${matches.length} existing matches.`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
