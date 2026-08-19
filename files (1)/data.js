/* ============================================================
   PawPal — Mock Data Layer (localStorage backed)
   ============================================================ */

const IMG = (seed, w = 800, h = 800) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

const DOG_IMAGES = [
  "photo-1552053831-71594a27632d",
  "photo-1583337130417-3346a1be7dee",
  "photo-1518715303255-59b31c5c4a37",
  "photo-1517849845537-4d257902861a",
  "photo-1543466835-00a7907e9de1",
  "photo-1601758228041-f3b2795255f1",
  "photo-1587300003388-59208cc962cb",
  "photo-1477884143823-b4de1cea9e7d",
  "photo-1591160690555-5debfba289f0",
  "photo-1601979031925-424e53b6caaa",
  "photo-1548199973-03cce0bbc87b",
  "photo-1450778869180-41d0601e046e",
];
const CAT_IMAGES = [
  "photo-1514888286974-6c03e2ca1dba",
  "photo-1533738363-b7f9aef128ce",
  "photo-1533743983669-94fa5c4338ec",
  "photo-1495360010541-f48722b34f7d",
  "photo-1571566882372-1598d88abd90",
  "photo-1526336024174-e58f5cdd8e13",
  "photo-1592194996308-7b43878e84a6",
  "photo-1519052537078-e6302a4968d4",
  "photo-1541781774459-bb2af2f05b55",
];
const RABBIT_IMAGES = [
  "photo-1585110396000-c9ffd4e4b308",
  "photo-1585110396000-c9ffd4e4b308",
];

const DOG_BREEDS = [
  "Golden Retriever",
  "Labrador Mix",
  "Beagle",
  "Indie (Desi Dog)",
  "Shih Tzu",
  "Pug",
  "German Shepherd Mix",
  "Cocker Spaniel",
  "Dachshund",
  "Border Collie",
  "Husky Mix",
  "Pomeranian",
];
const CAT_BREEDS = [
  "Domestic Shorthair",
  "Persian Mix",
  "Siamese Mix",
  "Indie Cat",
  "Bombay Cat",
  "Maine Coon Mix",
  "Ragdoll Mix",
  "British Shorthair Mix",
];

const DOG_NAMES = [
  "Simba",
  "Bruno",
  "Coco",
  "Rocky",
  "Milo",
  "Bella",
  "Max",
  "Luna",
  "Charlie",
  "Daisy",
  "Leo",
  "Zoe",
  "Bailey",
  "Rusty",
  "Tofu",
  "Ginger",
  "Nala",
  "Buddy",
  "Pepper",
  "Maple",
];
const CAT_NAMES = [
  "Momo",
  "Ziggy",
  "Cleo",
  "Oreo",
  "Whiskey",
  "Misty",
  "Salem",
  "Nala",
  "Tom",
  "Suki",
  "Loki",
  "Chai",
  "Biscuit",
  "Marbles",
];

const SHELTERS = [
  {
    id: "sh1",
    name: "Happy Tails Rescue",
    city: "Mumbai",
    rating: 4.9,
    pets: 34,
    img: IMG("photo-1548199973-03cce0bbc87b", 200, 200),
    lat: 19.07,
    lng: 72.87,
    verified: true,
  },
  // {
  //   id: "sh2",
  //   name: "Second Chance Sanctuary",
  //   city: "Pune",
  //   rating: 4.8,
  //   pets: 21,
  //   img: IMG("photo-1517849845537-4d257902861a", 200, 200),
  //   lat: 18.52,
  //   lng: 73.85,
  //   verified: true,
  // },
  // {
  //   id: "sh3",
  //   name: "Paws & Hope Foundation",
  //   city: "Bengaluru",
  //   rating: 4.7,
  //   pets: 28,
  //   img: IMG("photo-1583337130417-3346a1be7dee", 200, 200),
  //   lat: 12.97,
  //   lng: 77.59,
  //   verified: true,
  // },
  // {
  //   id: "sh4",
  //   name: "Compassion Animal Home",
  //   city: "Delhi",
  //   rating: 4.6,
  //   pets: 19,
  //   img: IMG("photo-1518715303255-59b31c5c4a37", 200, 200),
  //   lat: 28.61,
  //   lng: 77.2,
  //   verified: true,
  // },
  // {
  //   id: "sh5",
  //   name: "Furry Friends Trust",
  //   city: "Chennai",
  //   rating: 4.9,
  //   pets: 17,
  //   img: IMG("photo-1587300003388-59208cc962cb", 200, 200),
  //   lat: 13.08,
  //   lng: 80.27,
  //   verified: false,
  // },
];

const TRAITS_POOL = [
  "Playful",
  "Cuddly",
  "Loyal",
  "Gentle",
  "Energetic",
  "Calm",
  "Independent",
  "Affectionate",
  "Curious",
  "Protective",
  "Shy at first",
  "Great with kids",
];

function seededRand(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generatePets() {
  const pets = [];
  let id = 1;
  // 14 dogs, 8 cats, 3 rabbits/other = 25 pets
  for (let i = 0; i < 14; i++) {
    const r = seededRand(id * 7.3);
    pets.push({
      id: "p" + id,
      species: "Dog",
      name: DOG_NAMES[i % DOG_NAMES.length],
      breed: DOG_BREEDS[i % DOG_BREEDS.length],
      age: 1 + Math.floor(seededRand(id) * 7),
      ageUnit: seededRand(id * 2) > 0.3 ? "years" : "months",
      gender: i % 2 === 0 ? "Male" : "Female",
      size: ["Small", "Medium", "Large"][Math.floor(seededRand(id * 3) * 3)],
      vaccinated: seededRand(id * 4) > 0.15,
      neutered: seededRand(id * 5) > 0.3,
      image: IMG(DOG_IMAGES[i % DOG_IMAGES.length], 700, 700),
      gallery: [
        IMG(DOG_IMAGES[i % DOG_IMAGES.length], 900, 900),
        IMG(DOG_IMAGES[(i + 3) % DOG_IMAGES.length], 900, 900),
        IMG(DOG_IMAGES[(i + 6) % DOG_IMAGES.length], 900, 900),
      ],
      personality: shuffle(TRAITS_POOL, id).slice(0, 3),
      shelter: SHELTERS[i % SHELTERS.length],
      location: SHELTERS[i % SHELTERS.length].city,
      description:
        "Rescued from the streets and nursed back to full health, this good soul is now ready to shower a family with unconditional love. Comes with a gentle temperament and a big heart.",
      compatibility: {
        kids: seededRand(id * 6) > 0.25,
        dogs: seededRand(id * 7) > 0.3,
        cats: seededRand(id * 8) > 0.5,
        apartment: seededRand(id * 9) > 0.35,
      },
      medical: [
        {
          date: "Rescued",
          title: "Found & sheltered",
          note: "Rescued from the streets, given a full health check-up.",
        },
        {
          date: "Week 2",
          title: "Vaccinations started",
          note: "First round of core vaccines administered.",
        },
        {
          date: "Week 6",
          title: "Deworming & grooming",
          note: "Deworming completed, full groom and bath.",
        },
        {
          date: "Month 2",
          title: "Sterilization",
          note:
            seededRand(id * 10) > 0.3
              ? "Spay/neuter surgery completed successfully."
              : "Scheduled for sterilization soon.",
        },
      ],
      adoptionFee: 1500 + Math.floor(seededRand(id * 11) * 20) * 100,
      featured: i < 8,
    });
    id++;
  }
  for (let i = 0; i < 8; i++) {
    const r = seededRand(id * 7.3);
    pets.push({
      id: "p" + id,
      species: "Cat",
      name: CAT_NAMES[i % CAT_NAMES.length],
      breed: CAT_BREEDS[i % CAT_BREEDS.length],
      age: 1 + Math.floor(seededRand(id) * 6),
      ageUnit: seededRand(id * 2) > 0.4 ? "years" : "months",
      gender: i % 2 === 0 ? "Female" : "Male",
      size: ["Small", "Medium"][Math.floor(seededRand(id * 3) * 2)],
      vaccinated: seededRand(id * 4) > 0.2,
      neutered: seededRand(id * 5) > 0.25,
      image: IMG(CAT_IMAGES[i % CAT_IMAGES.length], 700, 700),
      gallery: [
        IMG(CAT_IMAGES[i % CAT_IMAGES.length], 900, 900),
        IMG(CAT_IMAGES[(i + 2) % CAT_IMAGES.length], 900, 900),
        IMG(CAT_IMAGES[(i + 4) % CAT_IMAGES.length], 900, 900),
      ],
      personality: shuffle(TRAITS_POOL, id).slice(0, 3),
      shelter: SHELTERS[(i + 2) % SHELTERS.length],
      location: SHELTERS[(i + 2) % SHELTERS.length].city,
      description:
        "A graceful, affectionate companion who loves sunny windowsills and quiet laps. Litter-trained and easygoing — the perfect addition to a calm household.",
      compatibility: {
        kids: seededRand(id * 6) > 0.3,
        dogs: seededRand(id * 7) > 0.55,
        cats: seededRand(id * 8) > 0.2,
        apartment: seededRand(id * 9) > 0.1,
      },
      medical: [
        {
          date: "Rescued",
          title: "Found & sheltered",
          note: "Rescued and brought in for evaluation.",
        },
        {
          date: "Week 2",
          title: "Vaccinations started",
          note: "FVRCP vaccination administered.",
        },
        {
          date: "Week 5",
          title: "Deworming & grooming",
          note: "Deworming and hygiene check completed.",
        },
        {
          date: "Month 2",
          title: "Sterilization",
          note:
            seededRand(id * 10) > 0.35
              ? "Spay/neuter surgery completed successfully."
              : "Scheduled for sterilization soon.",
        },
      ],
      adoptionFee: 1000 + Math.floor(seededRand(id * 11) * 15) * 100,
      featured: i < 5,
    });
    id++;
  }
  const otherNames = ["Thumper", "Clover", "Peanut"];
  const otherBreeds = ["Dutch Rabbit", "Lop Rabbit", "Indie Rabbit"];
  for (let i = 0; i < 3; i++) {
    pets.push({
      id: "p" + id,
      species: "Rabbit",
      name: otherNames[i],
      breed: otherBreeds[i],
      age: 1 + i,
      ageUnit: "years",
      gender: i % 2 === 0 ? "Male" : "Female",
      size: "Small",
      vaccinated: true,
      neutered: i > 0,
      image: IMG("photo-1585110396000-c9ffd4e4b308", 700, 700),
      gallery: [
        IMG("photo-1585110396000-c9ffd4e4b308", 900, 900),
        IMG("photo-1585110396000-c9ffd4e4b308", 900, 900),
      ],
      personality: shuffle(TRAITS_POOL, id).slice(0, 3),
      shelter: SHELTERS[i % SHELTERS.length],
      location: SHELTERS[i % SHELTERS.length].city,
      description:
        "A gentle, quiet companion who loves fresh greens and quiet corners to hop around in.",
      compatibility: { kids: true, dogs: false, cats: false, apartment: true },
      medical: [
        {
          date: "Rescued",
          title: "Found & sheltered",
          note: "Rescued and given a health check.",
        },
      ],
      adoptionFee: 800,
      featured: i === 0,
    });
    id++;
  }
  return pets;
}

function shuffle(arr, seed) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(seededRand(seed + i * 3.7) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SUCCESS_STORIES = [
  {
    name: "Ananya & Simba",
    quote:
      "Simba turned our quiet home into a home full of laughter. Best decision we ever made.",
    before: IMG("photo-1583511655857-d19b40a7a54e", 500, 500),
    after: IMG("photo-1548199973-03cce0bbc87b", 500, 500),
    person: IMG("photo-1544005313-94ddf0286df2", 100, 100),
  },
  {
    name: "Rohan & Momo",
    quote:
      "Momo was scared of everything at first. Now she rules the couch like she owns it.",
    before: IMG("photo-1526336024174-e58f5cdd8e13", 500, 500),
    after: IMG("photo-1533738363-b7f9aef128ce", 500, 500),
    person: IMG("photo-1500648767791-00dcc994a43e", 100, 100),
  },
  {
    name: "The Mehta Family & Rocky",
    quote:
      "Our kids learned kindness and responsibility the day Rocky came home.",
    before: IMG("photo-1601758228041-f3b2795255f1", 500, 500),
    after: IMG("photo-1591160690555-5debfba289f0", 500, 500),
    person: IMG("photo-1531123897727-8f129e1688ce", 100, 100),
  },
];

const TESTIMONIALS = [
  {
    text: "The adoption process was so smooth and transparent. PawPal made a life-changing decision feel easy.",
    name: "Ishaan Verma",
    role: "Adopter, Mumbai",
  },
  {
    text: "As a shelter, PawPal has helped us find loving homes 3x faster than before.",
    name: "Happy Tails Rescue",
    role: "Partner Shelter",
  },
  {
    text: "I found my best friend within a week of browsing. The filters made it effortless.",
    name: "Priya Nair",
    role: "Adopter, Bengaluru",
  },
  {
    text: "Their AI recommendations actually understood what kind of companion I needed.",
    name: "Karan Shah",
    role: "Adopter, Pune",
  },
];

const FAQS = [
  {
    q: "How does the adoption process work?",
    a: "Browse available pets, submit an application with your details, and our shelter partners review it within 2-3 days. Once approved, you'll schedule a meet-and-greet before finalizing the adoption.",
  },
  {
    q: "Is there an adoption fee?",
    a: "Yes, a small fee covers vaccination, sterilization, and medical care already provided. Fees typically range from ₹800 to ₹3,500 depending on the pet.",
  },
  {
    q: "Can I adopt if I live in an apartment?",
    a: "Absolutely! Many of our pets are apartment-friendly. Use the 'Apartment friendly' filter on the Browse page to find the best match.",
  },
  {
    q: "What if the adoption doesn't work out?",
    a: "We offer a 30-day rehoming support window. Our team and partner shelters will help find a solution, including rehoming if truly necessary.",
  },
  {
    q: "Do shelters verify adopters?",
    a: "Yes, every application goes through a verification and review workflow by the shelter and our admin team to ensure the pet's wellbeing.",
  },
];

// ---------------- Safe storage (falls back to in-memory if localStorage
// is blocked/unavailable, e.g. inside some restricted preview iframes) ----------------
const SafeStorage = (function () {
  let backend = null;
  try {
    const testKey = "__pp_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    backend = window.localStorage;
  } catch (e) {
    console.warn(
      "PawPal: localStorage unavailable, using in-memory storage fallback.",
    );
    const mem = new Map();
    backend = {
      getItem: (k) => (mem.has(k) ? mem.get(k) : null),
      setItem: (k, v) => mem.set(k, String(v)),
      removeItem: (k) => mem.delete(k),
    };
  }
  return backend;
})();

// ---------------- LocalStorage-backed store ----------------
const Store = {
  init() {
    if (!SafeStorage.getItem("pp_pets"))
      SafeStorage.setItem("pp_pets", JSON.stringify(generatePets()));
    if (!SafeStorage.getItem("pp_categories"))
      SafeStorage.setItem(
        "pp_categories",
        JSON.stringify(["Dog", "Cat", "Rabbit"]),
      );
    if (!SafeStorage.getItem("pp_users"))
      SafeStorage.setItem(
        "pp_users",
        JSON.stringify([
          {
            id: "u_admin",
            name: "Admin User",
            email: "admin@pawpal.com",
            password: "admin123",
            role: "admin",
          },
          {
            id: "u_shelter",
            name: "Happy Tails Rescue",
            email: "shelter@pawpal.com",
            password: "shelter123",
            role: "shelter",
            shelterId: "sh1",
          },
          {
            id: "u_demo",
            name: "Demo Adopter",
            email: "demo@pawpal.com",
            password: "demo123",
            role: "user",
          },
        ]),
      );
    if (!SafeStorage.getItem("pp_applications"))
      SafeStorage.setItem("pp_applications", JSON.stringify([]));
    if (!SafeStorage.getItem("pp_favorites"))
      SafeStorage.setItem("pp_favorites", JSON.stringify([]));
    if (!SafeStorage.getItem("pp_donations"))
      SafeStorage.setItem("pp_donations", JSON.stringify([]));
    if (!SafeStorage.getItem("pp_session"))
      SafeStorage.setItem("pp_session", JSON.stringify(null));
    if (!SafeStorage.getItem("pp_feedback"))
      SafeStorage.setItem("pp_feedback", JSON.stringify([]));
    if (!SafeStorage.getItem("pp_notifications"))
      SafeStorage.setItem("pp_notifications", JSON.stringify([]));
    if (!SafeStorage.getItem("pp_settings"))
      SafeStorage.setItem(
        "pp_settings",
        JSON.stringify({
          siteName: "PawPal",
          heroTitle: "Find Your Perfect Companion",
          heroSubtitle:
            "Every pet on PawPal is rescued, vaccinated, and waiting for a home that feels like forever. Search, meet, and adopt — all in one gentle, guided journey.",
          aboutText:
            "PawPal started as a weekend project by animal lovers frustrated with how hard it was to find trustworthy adoption listings. Today we partner with shelters across the country, helping thousands of pets find homes every year — all while keeping the process transparent, respectful, and joyful.",
          statPetsAdopted: "100+",
          statHappyFamilies: "50+",
          footerTagline:
            "A premium adoption platform connecting rescued, vaccinated animals with loving forever homes across India.",
          contactEmail: "hello@pawpal.com",
          contactPhone: "+91 98200 12345",
        }),
      );
  },
  settings() {
    return JSON.parse(SafeStorage.getItem("pp_settings") || "{}");
  },
  saveSettings(s) {
    SafeStorage.setItem("pp_settings", JSON.stringify(s));
  },
  categories() {
    return JSON.parse(
      SafeStorage.getItem("pp_categories") || '["Dog","Cat","Rabbit"]',
    );
  },
  saveCategories(c) {
    SafeStorage.setItem("pp_categories", JSON.stringify(c));
  },
  addCategory(name) {
    const c = this.categories();
    if (!c.includes(name)) {
      c.push(name);
      this.saveCategories(c);
    }
    return c;
  },
  pets() {
    return JSON.parse(SafeStorage.getItem("pp_pets") || "[]");
  },
  savePets(p) {
    SafeStorage.setItem("pp_pets", JSON.stringify(p));
  },
  petById(id) {
    return this.pets().find((p) => p.id === id);
  },
  addPet(pet) {
    const pets = this.pets();
    pet.id = "p_" + Date.now();
    pets.unshift(pet);
    this.savePets(pets);
    return pet;
  },
  updatePet(id, updates) {
    const pets = this.pets().map((p) =>
      p.id === id ? { ...p, ...updates } : p,
    );
    this.savePets(pets);
  },
  deletePet(id) {
    this.savePets(this.pets().filter((p) => p.id !== id));
  },
  users() {
    return JSON.parse(SafeStorage.getItem("pp_users") || "[]");
  },
  saveUsers(u) {
    SafeStorage.setItem("pp_users", JSON.stringify(u));
  },
  applications() {
    return JSON.parse(SafeStorage.getItem("pp_applications") || "[]");
  },
  saveApplications(a) {
    SafeStorage.setItem("pp_applications", JSON.stringify(a));
  },
  favorites() {
    return JSON.parse(SafeStorage.getItem("pp_favorites") || "[]");
  },
  saveFavorites(f) {
    SafeStorage.setItem("pp_favorites", JSON.stringify(f));
  },
  toggleFavorite(petId) {
    let f = this.favorites();
    if (f.includes(petId)) f = f.filter((x) => x !== petId);
    else f.push(petId);
    this.saveFavorites(f);
    return f.includes(petId);
  },
  donations() {
    return JSON.parse(SafeStorage.getItem("pp_donations") || "[]");
  },
  saveDonations(d) {
    SafeStorage.setItem("pp_donations", JSON.stringify(d));
  },
  session() {
    return JSON.parse(SafeStorage.getItem("pp_session") || "null");
  },
  setSession(u) {
    SafeStorage.setItem("pp_session", JSON.stringify(u));
  },
  addApplication(app) {
    const apps = this.applications();
    app.id = "APP" + (1000 + apps.length + 1);
    app.status = "Pending";
    app.date = new Date().toISOString();
    apps.unshift(app);
    this.saveApplications(apps);
    this.broadcastChange("applications");
    return app;
  },
  updateApplicationStatus(id, status) {
    const apps = this.applications().map((a) =>
      a.id === id ? { ...a, status } : a,
    );
    this.saveApplications(apps);
    this.broadcastChange("applications");
  },

  // ---- Feedback ----
  feedback() {
    return JSON.parse(SafeStorage.getItem("pp_feedback") || "[]");
  },
  saveFeedback(f) {
    SafeStorage.setItem("pp_feedback", JSON.stringify(f));
    this.broadcastChange("feedback");
  },
  addFeedback(entry) {
    const fb = this.feedback();
    entry.id = "FB" + Date.now();
    entry.date = new Date().toISOString();
    fb.unshift(entry);
    this.saveFeedback(fb);
    return entry;
  },
  deleteFeedback(id) {
    this.saveFeedback(this.feedback().filter((f) => f.id !== id));
  },

  // ---- Notifications ----
  notifications() {
    return JSON.parse(SafeStorage.getItem("pp_notifications") || "[]");
  },
  saveNotifications(n) {
    SafeStorage.setItem("pp_notifications", JSON.stringify(n));
  },
  addNotification(notif) {
    const list = this.notifications();
    notif.id = "NOTIF" + Date.now();
    notif.date = new Date().toISOString();
    notif.read = false;
    list.unshift(notif);
    this.saveNotifications(list);
    this.broadcastChange("notifications");
  },
  markNotificationsRead(email) {
    const list = this.notifications().map((n) =>
      n.userEmail === email ? { ...n, read: true } : n,
    );
    this.saveNotifications(list);
  },
  unreadCount(email) {
    return this.notifications().filter((n) => n.userEmail === email && !n.read).length;
  },

  // ---- BroadcastChannel cross-tab sync ----
  broadcastChange(key) {
    try {
      if (typeof BroadcastChannel !== "undefined") {
        const ch = new BroadcastChannel("pawpal_sync");
        ch.postMessage({ key, ts: Date.now() });
        ch.close();
      }
    } catch (e) {}
  },
};
Store.init();

// Listen for cross-tab data changes and re-render
(function initCrossTabSync() {
  try {
    if (typeof BroadcastChannel === "undefined") return;
    const ch = new BroadcastChannel("pawpal_sync");
    ch.addEventListener("message", () => {
      // Re-render current view when another tab changes data
      if (typeof App !== "undefined" && App.render) App.render();
    });
  } catch (e) {}
})();
