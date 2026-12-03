// Everything a client sees on the page lives in this file.
// To make a site for a new bakery, change this file and the files in /public.
// Paths have no leading slash so the site also works from a subfolder.

export const site = {
  // Set to false on a real client's site to hide the "demo content" notes.
  isDemo: true,

  name: "Little Layer",
  tagline: "Custom cake studio",
  city: "Columbus, OH",
  timezone: "America/New_York",

  phone: "+1 614-555-0142",
  phoneDisplay: "(614) 555-0142",
  email: "hello@littlelayer.example",
  address: "418 Maple Ave, Columbus, OH 43214",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Columbus+OH+bakery",

  hero: {
    video: "media/shortcake.mp4",
    poster: "media/shortcake-poster.jpg",
    title: "Cakes made slowly, for the days that matter.",
    text: "Custom birthday and wedding cakes from a small Columbus kitchen. Tell us the date and the idea, and we’ll bake it fresh for the day.",
    leadTime: "Order at least two weeks ahead, six for weddings.",
  },

  // Video blocks. Each plays on a loop once it scrolls into view.
  story: [
    {
      id: "chocolate",
      video: "media/chocolate.mp4",
      poster: "media/chocolate-poster.jpg",
      title: "It starts with real chocolate.",
      text: "Whole bars, broken by hand for every batch of ganache. No syrup from a bottle, no shortcuts in the filling.",
    },
    {
      id: "berries",
      video: "media/syrup.mp4",
      poster: "media/syrup-poster.jpg",
      title: "Then it meets the berries.",
      text: "Strawberries from the market that morning, never frozen, dipped while the chocolate is still warm.",
    },
  ],

  gallery: {
    title: "From the kitchen this week",
    // wide: spans two columns on desktop. wideOnPhone: also on phones.
    photos: [
      { src: "gallery/shortcake-side.jpg", alt: "Strawberry shortcake dusted with sugar", wide: true, wideOnPhone: true },
      { src: "gallery/berries-pour.jpg", alt: "Chocolate poured over strawberries" },
      { src: "gallery/shortcake-layers.jpg", alt: "Layers of sponge, cream and strawberries" },
      { src: "gallery/shortcake-sugar.jpg", alt: "Close-up of a sugar-dusted sponge" },
      { src: "gallery/berries-drizzle.jpg", alt: "Dark chocolate drizzled over strawberries" },
      { src: "gallery/chocolate-pile.jpg", alt: "Dark chocolate broken into pieces" },
      { src: "gallery/berries-glaze.jpg", alt: "Strawberries glazed in dark chocolate", wide: true },
    ] as { src: string; alt: string; wide?: boolean; wideOnPhone?: boolean }[],
  },

  menu: {
    title: "On the counter every day",
    text: "No order needed. Slices and small cakes until we sell out, usually mid-afternoon on Saturdays.",
    items: [
      { name: "Strawberry shortcake slice", note: "Vanilla sponge, cream, fresh strawberries", price: "$6.50" },
      { name: "Triple chocolate slice", note: "Dark chocolate, salted caramel, ganache", price: "$7" },
      { name: "Chocolate-dipped strawberries", note: "Box of six, dipped that morning", price: "$14" },
      { name: "Red velvet slice", note: "Red velvet, cream cheese frosting", price: "$6.50" },
      { name: "Mini cake, 4 inch", note: "Any counter flavor, feeds 2–4", price: "$28" },
      { name: "Cupcakes, box of 6", note: "Mixed flavors from the day’s bake", price: "$21" },
    ],
  },

  steps: {
    title: "How a custom order works",
    items: [
      { title: "Tell us the date and the idea", text: "Use the form below or call us. A photo or a rough sketch helps." },
      { title: "Get a sketch and a quote", text: "We reply within one working day with a drawing and a final price." },
      { title: "Book your date", text: "A 50% deposit holds the date. We bake no more than six custom cakes a day." },
      { title: "Pick it up, or we deliver", text: "Pickup is free. Delivery within 15 miles is $15." },
    ],
  },

  order: {
    flavors: ["Vanilla bean", "Dark chocolate", "Strawberry shortcake", "Red velvet", "Lemon", "Not sure yet"],
    sizes: [
      { label: "6 inch, feeds 8–10, from $58" },
      { label: "8 inch, feeds 14–18, from $84" },
      { label: "10 inch, feeds 24–30, from $128" },
      { label: "Tiered or wedding cake" },
    ],
  },

  reviews: {
    title: "What people say",
    items: [
      { text: "They turned a blurry phone photo into the exact cake my daughter wanted. It tasted even better than it looked.", author: "Jordan R.", context: "Birthday cake" },
      { text: "Easy to work with from the first email. The sketch matched the final cake almost line for line.", author: "Priya and Tom", context: "Wedding cake" },
      { text: "My Saturday stop for a shortcake slice. Get there before noon.", author: "Alex M.", context: "Regular" },
    ],
  },

  // 0 = Sunday. Times are 24h, in the bakery's timezone.
  hours: [
    { day: "Sunday", open: null, close: null },
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: "09:00", close: "18:00" },
    { day: "Wednesday", open: "09:00", close: "18:00" },
    { day: "Thursday", open: "09:00", close: "18:00" },
    { day: "Friday", open: "09:00", close: "19:00" },
    { day: "Saturday", open: "08:00", close: "16:00" },
  ] as { day: string; open: string | null; close: string | null }[],
};

export type Site = typeof site;
