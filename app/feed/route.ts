
import { prisma } from "@/lib/prisma";

const CURRENT_USER_ID = "current-user";

export async function GET() {
  try {
    const profiles = await prisma.profile.findMany({
      where: {
        isDiscoverable: true,
        receivedSwipes: {
          none: {
            fromProfileId: CURRENT_USER_ID,
          },
        },
      },
      select: {
        id: true,
        name: true,
        age: true,
        photo: true,
        bio: true,
        city: true,
        interests: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json({
      success: true,
      count: profiles.length,
      profiles,
    });
  } catch (error) {
    console.error("Feed error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to fetch profiles",
      },
      { status: 500 }
    );
  }
}
