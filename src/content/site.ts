// All copy and data live here, so the kit can be rebranded without touching components.
// This is a CONCEPT project: every name, number and address below is fictional.

export const site = {
  name: "Sunny Bun",
  url: "https://sunnybun.sanralabs.com",
  tagline: "Coffee, buns and a sunny seat.",
  description:
    "Sunny Bun is a neighbourhood café with good coffee, fresh buns and small plates. See the menu and reserve a table.",
  concept: "Concept project – Sunny Bun is a fictional café. Built by",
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
export type MenuGroup = { title: string; inCombo: boolean; items: MenuItem[] };

/** Prices in rupees. */
export const menu: MenuGroup[] = [
  {
    title: "Coffee",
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

export const space = {
  title: "Light all afternoon",
  disclosure: "Photos are AI-generated.",
  photos: [
    {
      src: "/images/space-window.webp",
      alt: "Corner table by a large window with a yellow cup and a glazed bun in the sun.",
      caption: "The window table",
      width: 1500,
      height: 1000,
    },
    {
      src: "/images/space-counter.webp",
      alt: "Café counter with a glass case of buns, croissants and cookies.",
      caption: "The counter",
      width: 1500,
      height: 1000,
    },
    {
      src: "/images/space-long-table.webp",
      alt: "Long shared wooden table with dark purple chairs and stripes of sunlight.",
      caption: "The long table",
      width: 1500,
      height: 1000,
    },
    {
      src: "/images/space-outside.webp",
      alt: "Two small tables outside under a yellow awning.",
      caption: "Outside",
      width: 1500,
      height: 1000,
    },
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
