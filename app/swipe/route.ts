
import { prisma } from "@/lib/prisma";

const CURRENT_USER_ID = "current-user";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { profileId, action } = body;

    if (
      typeof profileId !== "string" ||
      !["LIKE", "PASS"].includes(action)
    ) {
      return Response.json(
        { success: false, message: "Invalid profileId or action" },
        { status: 400 }
      );
    }

    if (profileId === CURRENT_USER_ID) {
      return Response.json(
        { success: false, message: "Cannot swipe on yourself" },
        { status: 400 }
      );
    }

    const target = await prisma.profile.findFirst({
      where: {
        id: profileId,
        isDiscoverable: true,
      },
      select: { id: true },
    });

    if (!target) {
      return Response.json(
        { success: false, message: "Profile not found" },
        { status: 404 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      await tx.swipe.create({
        data: {
          fromProfileId: CURRENT_USER_ID,
          toProfileId: profileId,
          action,
        },
      });

      let isMatch = false;
      let matchedProfile = null;

      if (action === "LIKE") {
        const reverseLike = await tx.swipe.findUnique({
          where: {
            fromProfileId_toProfileId: {
              fromProfileId: profileId,
              toProfileId: CURRENT_USER_ID,
            },
          },
        });

        if (reverseLike?.action === "LIKE") {
          const [profileAId, profileBId] =
            [CURRENT_USER_ID, profileId].sort();

          const match = await tx.match.create({
            data: {
              profileAId,
              profileBId,
            },
          });

          isMatch = true;

          matchedProfile = await tx.profile.findUnique({
            where: { id: profileId },
            select: {
              id: true,
              name: true,
              age: true,
              photo: true,
              bio: true,
              city: true,
              interests: true,
            },
          });
        }
      }

      return { isMatch, matchedProfile };
    });

    return Response.json({
      success: true,
      message: result.isMatch
        ? "It's a match!"
        : "Swipe recorded successfully",
      isMatch: result.isMatch,
      match: result.matchedProfile,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return Response.json(
        {
          success: false,
          message: "You have already swiped on this profile",
        },
        { status: 409 }
      );
    }

    console.error("Swipe error:", error);

    return Response.json(
      { success: false, message: "Failed to record swipe" },
      { status: 500 }
    );
  }
}
