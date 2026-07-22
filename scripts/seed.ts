import { db } from "../src/lib/db";

async function main() {
  // ---- Settings ----
  const settings: Record<string, string> = {
    siteName: "chatrobondhon socity",
    taglineEn: "Building Hope, Changing Lives Together",
    taglineBn: "আশা তৈরি করছি, একসাথে জীবন বদলাচ্ছি",
    address:
      "House 12, Road 5, Block C, Banani, Dhaka 1213, Bangladesh",
    phone: "+880 1700-000000",
    email: "info@prottasha.org",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
    mapEmbed:
      "https://www.google.com/maps?q=Banani,Dhaka&output=embed",
  };
  for (const [k, v] of Object.entries(settings)) {
    await db.setting.upsert({ where: { key: k }, update: { value: v }, create: { key: k, value: v } });
  }

  // ---- Stats ----
  const stats = [
    { key: "members", labelEn: "Active Members", labelBn: "সক্রিয় সদস্য", value: 1240, icon: "Users" },
    { key: "volunteers", labelEn: "Volunteers", labelBn: "স্বেচ্ছাসেবী", value: 860, icon: "HandHeart" },
    { key: "events", labelEn: "Events Organized", labelBn: "আয়োজিত ইভেন্ট", value: 312, icon: "CalendarDays" },
    { key: "donations", labelEn: "People Helped", labelBn: "সাহায্যপ্রাপ্ত মানুষ", value: 45000, icon: "HeartHandshake" },
  ];
  for (const s of stats) {
    await db.stat.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  // ---- Programs ----
  const programs = [
    {
      titleEn: "Education for All",
      titleBn: "সবার জন্য শিক্ষা",
      descEn:
        "Free schooling, scholarships and learning materials for underprivileged children in rural Bangladesh.",
      descBn:
        "গ্রাম বাংলার অবহেলিত শিশুদের জন্য বিনামূল্যে স্কুলিং, বৃত্তি ও শিক্ষা উপকরণ।",
      icon: "GraduationCap",
      image: "/images/prog-education.png",
      category: "education",
    },
    {
      titleEn: "Health for Hope",
      titleBn: "আশার স্বাস্থ্য",
      descEn:
        "Free medical camps, maternal care and medicine distribution in remote communities.",
      descBn:
        "প্রত্যন্ত এলাকায় বিনামূল্যে চিকিৎসা ক্যাম্প, মাতৃসেবা ও ওষুধ বিতরণ।",
      icon: "Stethoscope",
      image: "/images/prog-health.png",
      category: "health",
    },
    {
      titleEn: "Green Bangladesh",
      titleBn: "সবুজ বাংলাদেশ",
      descEn:
        "Tree plantation, river cleanup and climate awareness drives led by youth volunteers.",
      descBn:
        "তরুণ স্বেচ্ছাসেবীদের নেতৃত্বে বৃক্ষরোপণ, নদী পরিচ্ছন্নতা ও জলবায়ু সচেতনতা।",
      icon: "Leaf",
      image: "/images/prog-environment.png",
      category: "environment",
    },
    {
      titleEn: "Food Relief",
      titleBn: "খাদ্য সহায়তা",
      descEn:
        "Emergency food packs and nutritional support for families facing hunger and crisis.",
      descBn:
        "ক্ষুধা ও সংকটে থাকা পরিবারের জন্য জরুরি খাদ্য প্যাকেট ও পুষ্টি সহায়তা।",
      icon: "Apple",
      image: "/images/prog-food.png",
      category: "relief",
    },
    {
      titleEn: "Women Empowerment",
      titleBn: "নারী ক্ষমতায়ন",
      descEn:
        "Vocational training, micro-grants and entrepreneurship support for women.",
      descBn:
        "নারীদের জন্য কারিগরি প্রশিক্ষণ, ক্ষুদ্র অনুদান ও উদ্যোক্তা সহায়তা।",
      icon: "Sparkles",
      image: "/images/prog-women.png",
      category: "empowerment",
    },
    {
      titleEn: "Disaster Response",
      titleBn: "দুর্যোগ সাড়া",
      descEn:
        "Rapid relief — shelter, blankets, clean water and rescue support during floods and cyclones.",
      descBn:
        "বন্যা ও ঘূর্ণিঝড়ে দ্রুত ত্রাণ — আশ্রয়, কম্বল, নিরাপদ পানি ও উদ্ধার সহায়তা।",
      icon: "LifeBuoy",
      image: "/images/prog-disaster.png",
      category: "relief",
    },
  ];
  for (const p of programs) {
    const existing = await db.program.findFirst({ where: { titleEn: p.titleEn } });
    if (!existing) await db.program.create({ data: p });
  }

  // ---- Events ----
  const now = new Date();
  const future = (days: number) => new Date(now.getTime() + days * 86400000);
  const events = [
    {
      titleEn: "Annual Charity Gala 2025",
      titleBn: "বার্ষিক দাতব্য গালা ২০২৫",
      descEn:
        "An evening of music, stories and fundraising to support our education programs across 12 districts.",
      descBn:
        "১২ জেলায় শিক্ষা কর্মসূচি সহায়তায় সঙ্গীত, গল্প ও তহবিল সংগ্রহের এক সন্ধ্যা।",
      location: "Radisson Blu, Dhaka",
      eventDate: future(21),
      image: "/images/event-1.png",
      category: "fundraiser",
    },
    {
      titleEn: "Free Medical Camp — Kurigram",
      titleBn: "বিনামূল্যে চিকিৎসা ক্যাম্প — কুড়িগ্রাম",
      descEn:
        "A two-day health camp offering free checkups, medicine and specialist consultations for 1,000+ patients.",
      descBn:
        "১,০০০+ রোগীর জন্য বিনামূল্যে চেকআপ, ওষুধ ও বিশেষজ্ঞ পরামর্শের দুই দিনের স্বাস্থ্য ক্যাম্প।",
      location: "Kurigram Sadar Hospital",
      eventDate: future(9),
      image: "/images/event-2.png",
      category: "health",
    },
    {
      titleEn: "Monsoon Tree Plantation Drive",
      titleBn: "বর্ষায় বৃক্ষরোপণ অভিযান",
      descEn:
        "Join 500 volunteers planting 10,000 saplings along the Buriganga riverbank.",
      descBn:
        "বুড়িগঙ্গা নদীর তীরে ১০,০০০ চারা রোপণে ৫০০ স্বেচ্ছাসেবীর সাথে যুক্ত হোন।",
      location: "Buriganga Riverbank, Dhaka",
      eventDate: future(-5),
      image: "/images/event-3.png",
      category: "environment",
      isPast: true,
    },
  ];
  for (const e of events) {
    const existing = await db.event.findFirst({ where: { titleEn: e.titleEn } });
    if (!existing) await db.event.create({ data: e });
  }

  // ---- Blog posts ----
  const posts = [
    {
      titleEn: "How One Classroom Changed a Village",
      titleBn: "কীভাবে একটি শ্রেণিকক্ষ একটি গ্রাম বদলে দিল",
      excerptEn:
        "A story from char-area students who now dream of becoming doctors and engineers.",
      excerptBn:
        "চরাঞ্চলের শিক্ষার্থীদের গল্প, যারা এখন ডাক্তার ও প্রকৌশলী হওয়ার স্বপ্ন দেখে।",
      contentEn:
        "When we opened our first community classroom in the chars of Kurigram in 2016, only eleven children showed up. Today, more than 600 students study across nine centers, and three of our first batch have entered university. This is the story of how a single room, a chalkboard, and a committed volunteer became the heartbeat of a village. Education is not just about literacy — it is about restoring the belief that the future can be different. With your support, we are proving that geography is not destiny.",
      contentBn:
        "২০১৬ সালে কুড়িগ্রামের চরে আমাদের প্রথম সামাজিক শ্রেণিকক্ষ খুললে মাত্র এগারোটি শিশু এসেছিল। আজ নয়টি কেন্দ্রে ৬০০-এর বেশি শিক্ষার্থী পড়ছে এবং প্রথম ব্যাচের তিনজন বিশ্ববিদ্যালয়ে ভর্তি হয়েছে। একটি ঘর, একটি ব্ল্যাকবোর্ড ও একজন নিবেদিত স্বেচ্ছাসেবী কীভাবে একটি গ্রামের হৃদস্পন্দন হয়ে উঠল — এটি সেই গল্প। শিক্ষা শুধু সাক্ষরতা নয় — এটি এই বিশ্বাস ফিরিয়ে আনা যে ভবিষ্যৎ অন্যরকম হতে পারে।",
      authorName: "Nadia Rahman",
      category: "education",
      coverImage: "/images/prog-education.png",
    },
    {
      titleEn: "5 Lessons from Running 50 Medical Camps",
      titleBn: "৫০টি চিকিৎসা ক্যাম্প পরিচালনার ৫টি শিক্ষা",
      excerptEn:
        "What we learned about trust, logistics and dignity while delivering free healthcare.",
      excerptBn:
        "বিনামূল্যে স্বাস্থ্যসেবা দিতে গিয়ে আস্থা, লজিস্টিকস ও মর্যাদা সম্পর্কে যা শিখলাম।",
      contentEn:
        "Over three years, our volunteer doctors have run more than fifty free medical camps across northern Bangladesh. Here are five lessons: (1) Trust takes longer to build than clinics. (2) Local volunteers are the real infrastructure. (3) Dignity is as important as diagnosis. (4) Follow-up beats first-aid. (5) Data, however small, compounds into impact. Every camp teaches us that healthcare is not a transaction — it is a relationship.",
      contentBn:
        "গত তিন বছরে আমাদের স্বেচ্ছাসেবী চিকিৎসকরা উত্তর বাংলায় পঞ্চাশটির বেশি বিনামূল্যে চিকিৎসা ক্যাম্প পরিচালনা করেছেন। পাঁচটি শিক্ষা: (১) ক্লিনিকের চেয়ে আস্থা গড়ে তুলতে বেশি সময় লাগে। (২) স্থানীয় স্বেচ্ছাসেবীরাই আসল অবকাঠামো। (৩) রোগ নির্ণয়ের মতোই মর্যাদা জরুরি। (৪) ফলোআপ প্রাথমিক চিকিৎসার চেয়ে কার্যকর। (৫) ছোট হলেও তথ্য পুঞ্জীভূত হয়ে প্রভাব ফেলে।",
      authorName: "Dr. Imran Hossain",
      category: "health",
      coverImage: "/images/prog-health.png",
    },
    {
      titleEn: "Why We Plant Trees in the Rain",
      titleBn: "আমরা কেন বৃষ্টিতে গাছ লাগাই",
      excerptEn:
        "Monsoon plantation isn't tradition — it's strategy for a climate-vulnerable delta.",
      excerptBn:
        "বর্ষায় বৃক্ষরোপণ কেবল ঐতিহ্য নয় — এটি জলবায়ু-ঝুঁকিপূর্ণ বদ্বীপের কৌশল।",
      contentEn:
        "Bangladesh is one of the most climate-vulnerable countries on earth. Our monsoon tree-plantation drives are not symbolic — they are strategic. Saplings planted during the rains have the highest survival rate, and riverbank plantation directly reduces erosion that displaces thousands each year. Last season, our volunteers planted 10,000 saplings with a 78% survival rate. Nature rewards those who work with its rhythm.",
      contentBn:
        "বাংলাদেশ পৃথিবীর অন্যতম জলবায়ু-ঝুঁকিপূর্ণ দেশ। আমাদের বর্ষায় বৃক্ষরোপণ কোনো প্রতীকী আয়োজন নয় — এটি কৌশলগত। বৃষ্টির সময় লাগানো চারার বেঁচে থাকার হার সবচেয়ে বেশি, আর নদীর তীরে বৃক্ষরোপণ সরাসরি ক্ষয় কমায় যা প্রতি বছর হাজার হাজার মানুষকে গৃহহীন করে। গত মৌসুমে আমাদের স্বেচ্ছাসেবীরা ১০,০০০ চারা লাগিয়েছেন, যার ৭৮% বেঁচে আছে। প্রকৃতি তাদেরই পুরস্কৃত করে যারা তার ছন্দে কাজ করে।",
      authorName: "Tanvir Alam",
      category: "environment",
      coverImage: "/images/prog-environment.png",
    },
  ];
  for (const p of posts) {
    const existing = await db.blogPost.findFirst({ where: { titleEn: p.titleEn } });
    if (!existing) await db.blogPost.create({ data: { ...p, status: "published" } });
  }

  // ---- Gallery ----
  const gallery = [
    { titleEn: "Winter Clothes Drive", titleBn: "শীতবস্ত্র বিতরণ", imageUrl: "/images/g1.png", category: "relief" },
    { titleEn: "Back to School", titleBn: "স্কুলে ফেরা", imageUrl: "/images/g2.png", category: "education" },
    { titleEn: "River Cleanup", titleBn: "নদী পরিচ্ছন্নতা", imageUrl: "/images/g3.png", category: "environment" },
    { titleEn: "Blood Donation Camp", titleBn: "রক্তদান শিবির", imageUrl: "/images/g4.png", category: "health" },
    { titleEn: "Women Graduation", titleBn: "নারী স্নাতকোত্তর", imageUrl: "/images/g5.png", category: "empowerment" },
    { titleEn: "Flood Relief Boat", titleBn: "বন্যা ত্রাণ বোট", imageUrl: "/images/g6.png", category: "relief" },
  ];
  for (const g of gallery) {
    const existing = await db.galleryItem.findFirst({ where: { imageUrl: g.imageUrl } });
    if (!existing) await db.galleryItem.create({ data: g });
  }

  // ---- Advisers ----
  const advisers = [
    { nameEn: "Dr. Saleha Begum", nameBn: "ডা. সালেহা বেগম", designationEn: "Chief Adviser", designationBn: "প্রধান উপদেষ্টা", order: 1 },
    { nameEn: "Adv. Rafiqul Islam", nameBn: "অ্যাড. রফিকুল ইসলাম", designationEn: "Legal Adviser", designationBn: "আইনি উপদেষ্টা", order: 2 },
    { nameEn: "Prof. Mahmuda Khan", nameBn: "অধ্যাপক মাহমুদা খান", designationEn: "Education Adviser", designationBn: "শিক্ষা উপদেষ্টা", order: 3 },
    { nameEn: "Dr. Anisur Rahman", nameBn: "ডা. আনিসুর রহমান", designationEn: "Health Adviser", designationBn: "স্বাস্থ্য উপদেষ্টা", order: 4 },
  ];
  for (const a of advisers) {
    const existing = await db.adviser.findFirst({ where: { nameEn: a.nameEn } });
    if (!existing) await db.adviser.create({ data: a });
  }

  // ---- Team ----
  const team = [
    { nameEn: "Nadia Rahman", nameBn: "নাদিয়া রহমান", roleEn: "Executive Director", roleBn: "নির্বাহী পরিচালক", order: 1 },
    { nameEn: "Tanvir Alam", nameBn: "তানভীর আলম", roleEn: "Programs Lead", roleBn: "কর্মসূচি প্রধান", order: 2 },
    { nameEn: "Sadia Islam", nameBn: "সাদিয়া ইসলাম", roleEn: "Volunteer Coordinator", roleBn: "স্বেচ্ছাসেবী সমন্বয়ক", order: 3 },
    { nameEn: "Mehedi Hasan", nameBn: "মেহেদী হাসান", roleEn: "Finance & Admin", roleBn: "অর্থ ও প্রশাসন", order: 4 },
  ];
  for (const t of team) {
    const existing = await db.teamMember.findFirst({ where: { nameEn: t.nameEn } });
    if (!existing) await db.teamMember.create({ data: t });
  }

  // ---- Policy ----
  await db.policy.upsert({
    where: { key: "privacy" },
    update: {},
    create: {
      key: "privacy",
      contentEn:
        "chatrobondhon socity respects your privacy. We collect personal information (name, email, phone) only to process donations, memberships, event registrations and to respond to your messages. We never sell your data to third parties. You may request access to or deletion of your data at any time by emailing info@prottasha.org. Donation and member records are stored securely and used solely for official communication and compliance.",
      contentBn:
        "ছাত্রবন্ধন সোসাইটি আপনার গোপনীয়তাকে সম্মান করে। আমরা ব্যক্তিগত তথ্য (নাম, ইমেইল, ফোন) কেবল অনুদান, সদস্যপদ, ইভেন্ট নিবন্ধন প্রক্রিয়াকরণ ও আপনার বার্তার উত্তর দেওয়ার জন্য সংগ্রহ করি। আমরা কখনোই আপনার তথ্য তৃতীয় পক্ষের কাছে বিক্রি করি না। যেকোনো সময় info@prottasha.org-এ ইমেইল করে আপনি আপনার তথ্য দেখতে বা মুছতে অনুরোধ করতে পারেন। অনুদান ও সদস্য রেকর্ড নিরাপদে সংরক্ষিত থাকে এবং কেবল দাপ্তরিক যোগাযোগ ও সম্মতির জন্য ব্যবহৃত হয়।",
    },
  });

  // ---- Demo admin ----
  const existingAdmin = await db.adminUser.findUnique({ where: { email: "admin@prottasha.org" } });
  if (!existingAdmin) {
    await db.adminUser.create({
      data: { email: "admin@prottasha.org", password: "admin123", name: "Super Admin", role: "super_admin" },
    });
  }

  // ---- Sample donors / volunteers / members / messages for admin richness ----
  const donorCount = await db.donation.count();
  if (donorCount === 0) {
    const donations = [
      { donorName: "Kamrul Hasan", email: "kamrul@example.com", phone: "+8801711111111", amount: 5000, message: "Keep up the good work!", method: "sslcommerz" },
      { donorName: "Farzana Akter", email: "farzana@example.com", phone: "+8801722222222", amount: 2000, method: "sslcommerz" },
      { donorName: "Anonymous", email: "anon@example.com", phone: "+8801733333333", amount: 15000, message: "For education program", method: "sslcommerz" },
      { donorName: "Rashed Khan", email: "rashed@example.com", phone: "+8801744444444", amount: 1000, method: "sslcommerz" },
    ];
    for (const d of donations) {
      await db.donation.create({ data: { ...d, txnId: "TXN" + Math.floor(Math.random() * 1e9), status: "success" } });
    }
  }

  const memberCount = await db.member.count();
  if (memberCount === 0) {
    const members = [
      { name: "Arif Hossain", phone: "+8801711000001", email: "arif@example.com", bloodGroup: "O+", status: "approved", memberId: "NGO-2025-0001" },
      { name: "Lamia Chowdhury", phone: "+8801711000002", email: "lamia@example.com", bloodGroup: "A+", status: "pending" },
      { name: "Sabbir Ahmed", phone: "+8801711000003", email: "sabbir@example.com", bloodGroup: "B+", status: "pending" },
    ];
    for (const m of members) await db.member.create({ data: m });
  }

  const volCount = await db.volunteer.count();
  if (volCount === 0) {
    const vols = [
      { name: "Rifat Hossain", email: "rifat@example.com", phone: "+8801811000001", skills: "First Aid, Teaching", area: "Dhaka", status: "approved" },
      { name: "Tasnia Anjum", email: "tasnia@example.com", phone: "+8801811000002", skills: "Photography, Social Media", area: "Chattogram", status: "pending" },
    ];
    for (const v of vols) await db.volunteer.create({ data: v });
  }

  const msgCount = await db.contactMessage.count();
  if (msgCount === 0) {
    const msgs = [
      { name: "Jahidul Islam", email: "jahid@example.com", subject: "Partnership inquiry", message: "We'd love to partner on a health camp in Sylhet." },
      { name: "Mitu Akter", email: "mitu@example.com", subject: "Volunteering", message: "How can I join the next tree plantation drive?" },
    ];
    for (const m of msgs) await db.contactMessage.create({ data: m });
  }

  console.log("Seed complete ✓");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
