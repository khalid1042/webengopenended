// The 6 sample rows, in ONE place so both users of them stay in sync:
// - scripts/seed.mts (the real lab seed: npm run db:seed, local file DB)
// - instrumentation.ts (Vercel demo only: in-memory DB, see that file)
export function demoSeedRows() {
  // Dates are staggered (hours ago) so "newest first" order is easy to see.
  const hoursAgo = (hours: number) =>
    new Date(Date.now() - hours * 60 * 60 * 1000);

  return [
    {
      title: "Black wireless earbuds case",
      description:
        "Lost my black earbuds charging case somewhere near the library entrance. It has a small scratch on the lid.",
      category: "Electronics",
      status: "lost",
      location: "Main Library entrance",
      contact: "ahmed.khan@student.university.edu",
      createdAt: hoursAgo(2),
    },
    {
      title: "Blue water bottle",
      description:
        "Found a blue steel water bottle left on a bench outside the cafeteria. Handed it to the cafeteria counter.",
      category: "Other",
      status: "found",
      location: "Cafeteria bench",
      contact: "0300-1234567",
      createdAt: hoursAgo(5),
    },
    {
      title: "Data Structures textbook",
      description:
        "Lost my Data Structures book (Cormen) after the morning lecture. My name is written on the first page.",
      category: "Books",
      status: "lost",
      location: "Lecture Hall B",
      contact: "fatima.noor@student.university.edu",
      createdAt: hoursAgo(26),
    },
    {
      title: "Student ID card",
      description:
        "Found a student ID card near the bus stop gate. The name on the card starts with 'Ali'. Collect from department office.",
      category: "Documents",
      status: "found",
      location: "Bus stop gate",
      contact: "Department office, Room 12",
      createdAt: hoursAgo(30),
    },
    {
      title: "Set of three keys on a red ring",
      description:
        "Found three keys on a red key ring on the stairs of the CS block. One key looks like a bike key.",
      category: "Keys",
      status: "found",
      location: "CS block stairs",
      contact: "0321-7654321",
      createdAt: hoursAgo(50),
    },
    {
      title: "Grey hoodie",
      description:
        "Lost my grey hoodie in the computer lab during the afternoon practical. It has a white logo on the chest.",
      category: "Clothing",
      status: "lost",
      location: "Computer Lab 3",
      contact: "usman.ali@student.university.edu",
      createdAt: hoursAgo(74),
    },
  ];
}
