
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const currentUser = {
  id: "current-user",
  name: "Alex",
  age: 21,
  photo: "https://i.pravatar.cc/600?img=12",
  bio: "Coffee, music and spontaneous adventures.",
  city: "Gurgaon",
  interests: "Music,Travel,Coffee",
  isDiscoverable: false,
};

const profiles = [
  {
    name: "Riya",
    age: 20,
    photo: "https://randomuser.me/api/portraits/women/1.jpg",
    bio: "Always looking for a new cafe or a reason to take a spontaneous trip.",
    city: "Gurgaon",
    interests: "Music,Photography,Travel",
  },
  {
    name: "Aarav",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Football on weekends, playlists for every mood.",
    city: "Delhi",
    interests: "Football,Music,Movies",
  },
  {
    name: "Meera",
    age: 21,
    photo: "https://randomuser.me/api/portraits/women/2.jpg",
    bio: "Collecting books, memories and pictures of pretty sunsets.",
    city: "Noida",
    interests: "Reading,Art,Photography",
  },
  {
    name: "Kabir",
    age: 23,
    photo: "https://randomuser.me/api/portraits/men/2.jpg",
    bio: "Building things, breaking things and figuring them out again.",
    city: "Bangalore",
    interests: "Technology,Gaming,Music",
  },
  {
    name: "Ananya",
    age: 20,
    photo: "https://randomuser.me/api/portraits/women/3.jpg",
    bio: "Trying new recipes and pretending I know what I'm doing.",
    city: "Mumbai",
    interests: "Cooking,Food,Travel",
  },
  {
    name: "Ishaan",
    age: 24,
    photo: "https://randomuser.me/api/portraits/men/3.jpg",
    bio: "Gym in the morning, discovering new music at night.",
    city: "Gurgaon",
    interests: "Fitness,Music,Coffee",
  },
  {
    name: "Sara",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/4.jpg",
    bio: "A little introverted until you mention movies or dogs.",
    city: "Delhi",
    interests: "Movies,Animals,Books",
  },
  {
    name: "Dev",
    age: 21,
    photo: "https://randomuser.me/api/portraits/men/4.jpg",
    bio: "Weekend drives, terrible jokes and really good coffee.",
    city: "Noida",
    interests: "Cars,Travel,Coffee",
  },
  {
    name: "Aditi",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/5.jpg",
    bio: "Usually found sketching or looking for live music.",
    city: "Bangalore",
    interests: "Art,Music,Design",
  },
  {
    name: "Arjun",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/5.jpg",
    bio: "Competitive about board games. Very unserious about everything else.",
    city: "Mumbai",
    interests: "Gaming,Cricket,Movies",
  },
  {
    name: "Kiara",
    age: 21,
    photo: "https://randomuser.me/api/portraits/women/6.jpg",
    bio: "Sunsets, long walks and conversations that go on for hours.",
    city: "Gurgaon",
    interests: "Travel,Reading,Nature",
  },
  {
    name: "Reyansh",
    age: 25,
    photo: "https://randomuser.me/api/portraits/men/6.jpg",
    bio: "Always up for a hike, a match or a last-minute plan.",
    city: "Delhi",
    interests: "Fitness,Adventure,Football",
  },
  {
    name: "Diya",
    age: 20,
    photo: "https://randomuser.me/api/portraits/women/7.jpg",
    bio: "Making playlists for people who haven't asked for them.",
    city: "Noida",
    interests: "Music,Dance,Photography",
  },
  {
    name: "Vivaan",
    age: 23,
    photo: "https://randomuser.me/api/portraits/men/7.jpg",
    bio: "Tech enthusiast with a serious weakness for street food.",
    city: "Bangalore",
    interests: "Technology,Food,Movies",
  },
  {
    name: "Naina",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/8.jpg",
    bio: "Finding little adventures in otherwise ordinary days.",
    city: "Mumbai",
    interests: "Travel,Photography,Cooking",
  },
  {
    name: "Rohan",
    age: 24,
    photo: "https://randomuser.me/api/portraits/men/8.jpg",
    bio: "A cricket fan who will defend his favourite team forever.",
    city: "Gurgaon",
    interests: "Cricket,Fitness,Music",
  },
  {
    name: "Tara",
    age: 21,
    photo: "https://randomuser.me/api/portraits/women/9.jpg",
    bio: "Art galleries, indie music and finding hidden places in the city.",
    city: "Delhi",
    interests: "Art,Music,Travel",
  },
  {
    name: "Advik",
    age: 20,
    photo: "https://randomuser.me/api/portraits/men/9.jpg",
    bio: "Part-time gamer, full-time overthinker.",
    city: "Noida",
    interests: "Gaming,Technology,Movies",
  },
  {
    name: "Myra",
    age: 24,
    photo: "https://randomuser.me/api/portraits/women/10.jpg",
    bio: "Books, brunch and finding excuses to travel.",
    city: "Bangalore",
    interests: "Books,Food,Travel",
  },
  {
    name: "Karan",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/10.jpg",
    bio: "Football, fitness and a never-ending search for good food.",
    city: "Mumbai",
    interests: "Football,Fitness,Food",
  },
  {
    name: "Ira",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/11.jpg",
    bio: "I take too many photos and never delete any of them.",
    city: "Gurgaon",
    interests: "Photography,Art,Music",
  },
  {
    name: "Neil",
    age: 21,
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    bio: "Coffee addict, amateur guitarist and professional napper.",
    city: "Delhi",
    interests: "Music,Coffee,Technology",
  },
  {
    name: "Sanya",
    age: 20,
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    bio: "Dancing badly but confidently is a personality trait.",
    city: "Noida",
    interests: "Dance,Movies,Travel",
  },
  {
    name: "Veer",
    age: 25,
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    bio: "Mountains over beaches. Always.",
    city: "Bangalore",
    interests: "Adventure,Nature,Photography",
  },
  {
    name: "Zoya",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/13.jpg",
    bio: "Food first, everything else can wait.",
    city: "Mumbai",
    interests: "Food,Cooking,Movies",
  },
  {
    name: "Yash",
    age: 24,
    photo: "https://randomuser.me/api/portraits/men/13.jpg",
    bio: "Big fan of spontaneous road trips and bigger playlists.",
    city: "Gurgaon",
    interests: "Travel,Music,Cars",
  },
  {
    name: "Avni",
    age: 21,
    photo: "https://randomuser.me/api/portraits/women/14.jpg",
    bio: "Trying to read more books than I buy.",
    city: "Delhi",
    interests: "Reading,Art,Coffee",
  },
  {
    name: "Dhruv",
    age: 23,
    photo: "https://randomuser.me/api/portraits/men/14.jpg",
    bio: "I enjoy solving problems, especially the ones in video games.",
    city: "Noida",
    interests: "Gaming,Technology,Football",
  },
  {
    name: "Mira",
    age: 20,
    photo: "https://randomuser.me/api/portraits/women/15.jpg",
    bio: "Looking for good conversations and better dessert places.",
    city: "Bangalore",
    interests: "Food,Photography,Travel",
  },
  {
    name: "Ayaan",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/15.jpg",
    bio: "A curious mind, a camera and no fixed weekend plans.",
    city: "Mumbai",
    interests: "Photography,Adventure,Music",
  },
];

async function main() {
  await prisma.profile.upsert({
    where: { id: currentUser.id },
    update: currentUser,
    create: currentUser,
  });

  for (let i = 0; i < profiles.length; i++) {
    const profile = profiles[i];
    const profileId = `profile-${String(i + 1).padStart(2, "0")}`;

    await prisma.profile.upsert({
      where: { id: profileId },
      update: {
        ...profile,
        isDiscoverable: true,
      },
      create: {
        id: profileId,
        ...profile,
        isDiscoverable: true,
      },
    });

    // First 8 profiles have already liked our user.
    if (i < 8) {
      await prisma.swipe.upsert({
        where: {
          fromProfileId_toProfileId: {
            fromProfileId: profileId,
            toProfileId: currentUser.id,
          },
        },
        update: { action: "LIKE" },
        create: {
          fromProfileId: profileId,
          toProfileId: currentUser.id,
          action: "LIKE",
        },
      });
    }
  }

  console.log("Database seeded successfully!");
  console.log("1 logged-in user created.");
  console.log("30 discoverable profiles created.");
  console.log("8 incoming likes seeded privately.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
