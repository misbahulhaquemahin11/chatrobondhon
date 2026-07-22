import { db } from "@/lib/db";

async function main() {
  const causes = [
    {
      titleEn: "Lending a Hand to Mothers in Need",
      titleBn: "প্রয়োজনে থাকা মায়েদের পাশে দাঁড়াই",
      descEn: "Support maternal healthcare, safe delivery kits and nutrition for expecting mothers in remote char areas.",
      descBn: "প্রত্যন্ত চরাঞ্চলের গর্ভবতী মায়েদের জন্য মাতৃসেবা, নিরাপদ প্রসব কিট ও পুষ্টি সহায়তা দিন।",
      image: "/images/prog-women.png",
      category: "health",
      raised: 65360, goal: 90000, daysLeft: 50, featured: true,
    },
    {
      titleEn: "A Fundraising Gala for Education Equality",
      titleBn: "শিক্ষা সমতার জন্য এক তহবিল সংগ্রহ গালা",
      descEn: "An evening gala to raise funds for scholarships and learning materials for 500 underserved students.",
      descBn: "৫০০ অবহেলিত শিক্ষার্থীর জন্য বৃত্তি ও শিক্ষা উপকরণে তহবিল সংগ্রহের এক সন্ধ্যা।",
      image: "/images/prog-education.png",
      category: "education",
      raised: 40000, goal: 65200, daysLeft: 24, featured: false,
    },
    {
      titleEn: "Cancer Treatment for Little Champions",
      titleBn: "ছোট্ট চ্যাম্পিয়নদের ক্যানসার চিকিৎসা",
      descEn: "Help fund life-saving cancer treatment and care for children from low-income families.",
      descBn: "নিম্ন আয়ের পরিবারের শিশুদের জীবন রক্ষাকারী ক্যানসার চিকিৎসা ও সেবায় সহায়তা করুন।",
      image: "/images/prog-health.png",
      category: "health",
      raised: 62000, goal: 65200, daysLeft: 12, featured: false,
    },
    {
      titleEn: "Empowering Women & Girls Through Education",
      titleBn: "শিক্ষার মাধ্যমে নারী ও কন্যাশিশুর ক্ষমতায়ন",
      descEn: "Vocational training, literacy classes and micro-grants to help women build independent livelihoods.",
      descBn: "নারীদের স্বাধীন জীবিকা গড়তে কারিগরি প্রশিক্ষণ, সাক্ষরতা শ্রেণি ও ক্ষুদ্র অনুদান।",
      image: "/images/prog-women.png",
      category: "empowerment",
      raised: 80000, goal: 85000, daysLeft: 8, featured: false,
    },
    {
      titleEn: "Clean Water for Coastal Villages",
      titleBn: "উপকূলীয় গ্রামের জন্য নিরাপদ পানি",
      descEn: "Install tube-wells and rainwater harvesting systems in cyclone-prone coastal communities.",
      descBn: "ঘূর্ণিঝড়-প্রবণ উপকূলীয় সমাজে টিউবওয়েল ও বৃষ্টির পানি সংরক্ষণ ব্যবস্থা স্থাপন।",
      image: "/images/prog-environment.png",
      category: "environment",
      raised: 28000, goal: 50000, daysLeft: 35, featured: false,
    },
    {
      titleEn: "Winter Warmth for Northern Families",
      titleBn: "উত্তরের পরিবারের জন্য শীতের উষ্ণতা",
      descEn: "Distribute blankets, warm clothes and heating support to families braving harsh northern winters.",
      descBn: "উত্তরের কঠিন শীতে থাকা পরিবারের জন্য কম্বল, শীতবস্ত্র ও উষ্ণতা সহায়তা বিতরণ।",
      image: "/images/prog-disaster.png",
      category: "relief",
      raised: 15000, goal: 40000, daysLeft: 18, featured: false,
    },
  ];
  for (const c of causes) {
    const existing = await db.cause.findFirst({ where: { titleEn: c.titleEn } });
    if (!existing) await db.cause.create({ data: c });
  }
  console.log("Causes seeded ✓");
}
main().catch(e => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
