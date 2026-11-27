
import { prisma } from "@/lib/prisma";

const CURRENT_USER_ID = "current-user";

export async function GET() {
  try {
    const matches = await prisma.match.findMany({
      where: {
        OR: [
          { profileAId: CURRENT_USER_ID },
          { profileBId: CURRENT_USER_ID },
        ],
      },
      include: {
        profileA: {
          select: {
            id: true,
            name: true,
            age: true,
            photo: true,
            bio: true,
            city: true,
            interests: true,
          },
        },
        profileB: {
          select: {
            id: true,
            name: true,
            age: true,
            photo: true,
            bio: true,
            city: true,
            interests: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedMatches = matches.map((match) => ({
      id: match.id,
      createdAt: match.createdAt,
      profile:
        match.profileAId === CURRENT_USER_ID
          ? match.profileB
          : match.profileA,
    }));

    return Response.json({
      success: true,
      count: formattedMatches.length,
      matches: formattedMatches,
    });
  } catch (error) {
    console.error("Matches error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to fetch matches",
      },
      { status: 500 }
    );
  }
}

