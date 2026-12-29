// All copy and data live here, so the kit can be rebranded without touching components.
// This is a CONCEPT project: every name, number and address below is fictional.

export const site = {
  name: "Sunny Bun",
  url: "https://sunnybun.sanralabs.com",
  tagline: "Coffee, buns and a sunny seat.",
  description:
    "Sunny Bun is a neighbourhood café with good coffee, fresh buns and small plates. See the menu and reserve a table.",
  concept:
    "Concept project – Sunny Bun is a fictional café and its photos are AI-generated. Built by",
  hero: {
    text: "Good coffee, buns baked every morning and a table in the light. Open every day, 8 am to 9 pm.",
  },
  nav: [
    { label: "Menu", href: "#menu" },
    { label: "The space", href: "#space" },
    { label: "Visit", href: "#visit" },
  ],
  contact: {
    phone: "+91 00000 00000", // placeholder – never a real number
    email: "hello@example.com",
    address: "12 Sample Street, Your City",
  },
  credit: { name: "Sanra Labs", href: "https://sanralabs.com" },
} as const;

export const combo = {
  name: "The 4 o'clock combo",
  titleLines: ["Any coffee.", "Any bake."],
  price: 249,
  when: "Weekdays, 3 to 6 pm",
  terms: "One coffee and one bake per combo. Eat in or take away.",
  example: { coffee: "Cappuccino", bake: "The Sunny Bun" },
} as const;

export type Diet = "veg" | "egg";
export type MenuItem = { name: string; note?: string; price: number; diet: Diet };
export type MenuGroup = {
  title: string;
  kind: "drinks" | "food";
  inCombo: boolean;
  items: MenuItem[];
};

export type Photo = { src: string; alt: string; width: number; height: number };

/** AI-generated photos. Each exists in public/images as name-480, -640, -960 and -1600. */
export const photos = {
  heroBun: {
    src: "/images/hero-bun.webp",
    alt: "A glazed bun with candied orange, torn open on a plate in bright sun.",
    width: 1790,
    height: 1848,
  },
  combo: {
    src: "/images/combo.webp",
    alt: "A cappuccino in a yellow cup next to a glazed bun on a sunlit wooden table.",
    width: 1260,
    height: 1010,
  },
  coldBrew: {
    src: "/images/cold-brew.webp",
    alt: "Cold brew being poured over ice in a tall glass.",
    width: 1330,
    height: 1995,
  },
  bakes: {
    src: "/images/bakes.webp",
    alt: "Glass case with glazed buns, croissants and cookies on the café counter.",
    width: 980,
    height: 1225,
  },
  window: {
    src: "/images/window.webp",
    alt: "Corner table by a large window, with purple chairs and long afternoon shadows.",
    width: 2300,
    height: 1664,
  },
  counter: {
    src: "/images/counter.webp",
    alt: "The café counter with an espresso machine, yellow cups and a case of fresh bakes.",
    width: 2300,
    height: 1604,
  },
} satisfies Record<string, Photo>;

export const menuIntro = {
  title: "The menu",
  text: "Short on purpose. Everything is vegetarian or made with egg, and the buns are baked here every morning.",
} as const;

/** Prices in rupees. */
export const menu: MenuGroup[] = [
  {
    title: "Coffee",
    kind: "drinks",
    inCombo: true,
    items: [
      { name: "Espresso", price: 160, diet: "veg" },
      { name: "Americano", price: 170, diet: "veg" },
      { name: "Cappuccino", price: 190, diet: "veg" },
      { name: "Flat white", price: 200, diet: "veg" },
      { name: "South Indian filter coffee", price: 160, diet: "veg" },
      { name: "Cold brew", price: 220, diet: "veg" },
    ],
  },
  {
    title: "Not coffee",
    kind: "drinks",
    inCombo: false,
    items: [
      { name: "Masala chai", price: 90, diet: "veg" },
      { name: "Hot chocolate", price: 210, diet: "veg" },
      { name: "Fresh lime soda", price: 120, diet: "veg" },
      { name: "Iced hibiscus tea", price: 150, diet: "veg" },
    ],
  },
  {
    title: "Bakes",
    kind: "food",
    inCombo: true,
    items: [
      { name: "The Sunny Bun", note: "Orange and cardamom", price: 130, diet: "veg" },
      { name: "Butter croissant", price: 150, diet: "veg" },
      { name: "Almond croissant", price: 190, diet: "egg" },
      { name: "Banana walnut loaf", price: 140, diet: "egg" },
      { name: "Dark chocolate cookie", price: 110, diet: "veg" },
      { name: "Lemon tart", price: 180, diet: "egg" },
    ],
  },
  {
    title: "Small plates",
    kind: "food",
    inCombo: false,
    items: [
      { name: "Mushroom toast", price: 280, diet: "veg" },
      { name: "Masala omelette toast", price: 240, diet: "egg" },
      { name: "Paneer and mint sandwich", price: 260, diet: "veg" },
      { name: "Tomato soup with sourdough", price: 230, diet: "veg" },
    ],
  },
];

export const reserve = {
  title: "Save a sunny seat",
  text: "Walk-ins are always welcome. Booking just makes sure your table is waiting.",
  daysAhead: 30,
  firstSlot: "08:00",
  lastSlot: "20:00",
  slotMinutes: 30,
  maxGuests: 8,
  seating: ["No preference", "Window", "Long table", "Outside"],
} as const;

/** Hours are on a 24-hour clock, Indian time. */
export const day = {
  title: "A day at Sunny Bun",
  parts: [
    {
      key: "morning",
      time: "8 am",
      from: 8,
      to: 15,
      title: "First buns out",
      text: "Warm buns, filter coffee and the quiet end of the long table.",
    },
    {
      key: "afternoon",
      time: "4 pm",
      from: 15,
      to: 18,
      title: "The sunny hour",
      text: "Light across every table. On weekdays, any coffee and any bake for ₹249.",
    },
    {
      key: "evening",
      time: "7 pm",
      from: 18,
      to: 21,
      title: "Soup and toast",
      text: "Mushroom toast, tomato soup and one last hot chocolate before nine.",
    },
  ],
} as const;

export const space = {
  title: "Pick your light",
  text: "Big windows, one yellow wall and chairs you can stay in for a while.",
  seats: [
    { name: "Window", text: "First to get the sun, first to be taken." },
    { name: "Long table", text: "Plug points, Wi-Fi and room to spread out." },
    { name: "Outside", text: "Fresh air, and dogs are welcome." },
  ],
} as const;

export const faqs = [
  {
    question: "Do I need to book?",
    answer: "No, walk in any time we are open. Booking just holds a table for you at busy hours.",
  },
  {
    question: "Is there Wi-Fi and a plug point?",
    answer: "Yes. Wi-Fi is free, and the long table has plug points at every other seat.",
  },
  {
    question: "Do you have vegan options?",
    answer:
      "A few drinks: espresso, americano, cold brew, fresh lime soda and iced hibiscus tea. Our bakes contain milk or egg.",
  },
  {
    question: "Can I bring my dog?",
    answer: "Yes, at the outside tables. Choose Outside when you reserve.",
  },
  {
    question: "Do you take large groups?",
    answer: "You can reserve online for up to 8 people. For more, message us first.",
  },
  {
    question: "When is the 4 o'clock combo on?",
    answer:
      "Weekdays, 3 to 6 pm. Any coffee and any bake for ₹249. Drinks under Not coffee are not included.",
  },
] as const;

export const allergyNote =
  "Allergies? Please tell us before you order. Our kitchen uses nuts, milk, wheat and egg.";

export const visit = {
  title: "Come and find the sun",
  hours: [
    { label: "Every day", time: "8:00 am – 9:00 pm" },
    { label: "4 o'clock combo", time: "Weekdays, 3 to 6 pm" },
  ],
  addressNote: "Sample address – this café is fictional.",
} as const;

export const demoNotes = {
  whatsapp: {
    title: "This is a demo",
    text: "Sunny Bun is a fictional café, so there is no one to message. On your site, this button opens a WhatsApp chat with you.",
  },
  directions: {
    title: "This is a demo",
    text: "Sunny Bun is a fictional café, so there is nowhere to go. On your site, this button opens your address in the visitor's map app.",
  },
} as const;

export const rupees = (amount: number) => `₹${amount}`;
