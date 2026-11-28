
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

const newNames: [string, "women" | "men"][] = [
  ["Ishita", "women"],
  ["Aditya", "men"],
  ["Sia", "women"],
  ["Rudra", "men"],
  ["Pihu", "women"],
  ["Samarth", "men"],
  ["Kavya", "women"],
  ["Manav", "men"],
  ["Aisha", "women"],
  ["Ritvik", "men"],
  ["Tanya", "women"],
  ["Shaurya", "men"],
  ["Mahi", "women"],
  ["Vihaan", "men"],
  ["Prisha", "women"],
  ["Aryan", "men"],
  ["Aarohi", "women"],
  ["Krish", "men"],
  ["Navya", "women"],
  ["Parth", "men"],
  ["Inaya", "women"],
  ["Raghav", "men"],
  ["Rhea", "women"],
  ["Siddharth", "men"],
  ["Aanya", "women"],
  ["Atharv", "men"],
  ["Shanaya", "women"],
  ["Kush", "men"],
  ["Aadhya", "women"],
  ["Om", "men"],
  ["Pranavi", "women"],
  ["Devansh", "men"],
  ["Ishani", "women"],
  ["Harsh", "men"],
  ["Lavanya", "women"],
  ["Nikhil", "men"],
  ["Esha", "women"],
  ["Yuvraj", "men"],
  ["Anvi", "women"],
  ["Rishabh", "men"],
  ["Samaira", "women"],
  ["Kunal", "men"],
  ["Mishti", "women"],
  ["Abhay", "men"],
  ["Ritika", "women"],
  ["Arnav", "men"],
  ["Vanya", "women"],
  ["Laksh", "men"],
  ["Riddhi", "women"],
  ["Akash", "men"],
  ["Ayesha", "women"],
  ["Akhil", "men"],
  ["Nyla", "women"],
  ["Samar", "men"],
  ["Anika", "women"],
  ["Rajat", "men"],
  ["Zara", "women"],
  ["Madhav", "men"],
  ["Apoorva", "women"],
  ["Pranav", "men"],
  ["Iraja", "women"],
  ["Tanish", "men"],
  ["Suhana", "women"],
  ["Kartik", "men"],
  ["Roshni", "women"],
  ["Abeer", "men"],
  ["Tanvi", "women"],
  ["Armaan", "men"],
  ["Palak", "women"],
  ["Jay", "men"],
];

const cities = [
  "Gurgaon",
  "Delhi",
  "Noida",
  "Bangalore",
  "Mumbai",
  "Pune",
  "Hyderabad",
];

const bios = [
  "Looking for new places, good coffee and people who make ordinary days memorable.",
  "My camera roll is 80% sunsets and 20% food.",
  "Always down for a spontaneous plan and a long conversation.",
  "Trying to balance work, hobbies and an unreasonable amount of screen time.",
  "A good playlist can fix almost anything.",
  "Weekend plans usually involve food, friends and exploring somewhere new.",
  "I like people who can laugh at themselves.",
  "Currently collecting experiences instead of things.",
  "Equal parts ambitious, curious and easily distracted by dogs.",
  "Here for good conversations and unexpectedly great adventures.",
  "Probably recommending a movie or sending you a song.",
  "Finding the best hidden cafes in every city I visit.",
  "I take my hobbies seriously, but not much else.",
  "A little competitive, very curious and always hungry.",
];

const interestSets = [
  "Music,Coffee,Travel",
  "Photography,Movies,Food",
  "Fitness,Technology,Gaming",
  "Reading,Art,Nature",
  "Football,Music,Travel",
  "Cooking,Food,Movies",
  "Design,Photography,Music",
  "Cricket,Fitness,Coffee",
  "Adventure,Travel,Nature",
  "Books,Movies,Technology",
];

const additionalProfiles = newNames.map(([name, gender], i) => ({
  name,
  age: 20 + (i % 6),
  photo: `https://randomuser.me/api/portraits/${gender}/${i + 16}.jpg`,
  bio: bios[i % bios.length],
  city: cities[i % cities.length],
  interests: interestSets[i % interestSets.length],
}));

const allProfiles = [...profiles, ...additionalProfiles];

async function main() {
  if (profiles.length !== 30 || additionalProfiles.length !== 70) {
    throw new Error("Expected exactly 30 original and 70 additional profiles.");
  }

  await prisma.profile.upsert({
    where: { id: currentUser.id },
    update: currentUser,
    create: currentUser,
  });

  for (let i = 0; i < allProfiles.length; i++) {
    const profile = allProfiles[i];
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
  }

  // 8 original incoming likes + 27 likes from newly added profiles.
  const incomingLikeNumbers = [
    ...Array.from({ length: 8 }, (_, i) => i + 1),
    ...Array.from({ length: 27 }, (_, i) => i + 31),
  ];

  await prisma.swipe.createMany({
    data: incomingLikeNumbers.map((profileNumber) => ({
      fromProfileId: `profile-${String(profileNumber).padStart(2, "0")}`,
      toProfileId: currentUser.id,
      action: "LIKE",
    })),
    skipDuplicates: true,
  });

  const profileCount = await prisma.profile.count({
    where: { isDiscoverable: true },
  });

  const incomingLikeCount = await prisma.swipe.count({
    where: {
      toProfileId: currentUser.id,
      action: "LIKE",
    },
  });

  const matchCount = await prisma.match.count({
    where: {
      OR: [
        { profileAId: currentUser.id },
        { profileBId: currentUser.id },
      ],
    },
  });

  console.log("Database seeded successfully!");
  console.log(`Discoverable profiles in database: ${profileCount}`);
  console.log(`Incoming likes for Alex: ${incomingLikeCount}`);
  console.log(`Existing matches preserved: ${matchCount}`);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
