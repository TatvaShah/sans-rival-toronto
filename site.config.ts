import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Sans Rival Toronto",
  shortName: "Sans Rival",
  tagline: "Sans Rival cakes, frozen Silvanas cookies and Filipino favourites, made in Toronto and the GTA since 2018.",
  category: "Filipino desserts",
  schemaType: "Bakery",
  area: "Toronto and GTA, ON",
  siteUrl: "https://sans-rival-toronto-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "bakery-pastel",
    colors: { accent: "#c07365" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Filipino desserts in Toronto and the GTA",
    headline: "Sans Rival and Silvanas, made in Toronto",
    subhead: "Sans Rival Toronto has been making Sans Rival and Silvanas in Toronto and the GTA since 2018. Our Sans Rival cakes layer crisp cashew meringue, rich buttercream and crunchy cashews, and our frozen Silvanas cookies come in 14 flavours you can mix and match. We also make frozen lumpia packs, gourmet atchara and specialty donuts. DM us, message us on Facebook or email us to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/sansrivalto" },
    images: [
      { src: "/images/post-2.jpg", alt: "A Sans Rival cake topped with piped buttercream swirls and chopped cashews", width: 1290, height: 1720 },
      { src: "/images/post-10.jpg", alt: "Rows of colourful frozen Silvanas cookies", width: 2048, height: 2692 },
      { src: "/images/post-1.jpg", alt: "Small Sans Rival cakes decorated in purple, cream and green", width: 1290, height: 1720 },
    ],
    secondaryCta: { label: "See the desserts", href: "#gallery" },
  },

  highlights: [
    "Pioneer of Sans Rival and Silvanas in Toronto and the GTA",
    "Established 2018",
    "Licensed business and Food Handler certified",
    "Silvanas in 14 flavours",
    "Lumpia, atchara and donuts",
  ],

  about: {
    title: "Filipino classics, made with care",
    body: [
      "Sans Rival Toronto is a licensed business with Food Handler certification, established in 2018 as a pioneer of Sans Rival and Silvanas in Toronto and the GTA.",
      "Our Sans Rival cakes are layers of crisp cashew meringue, rich buttercream and crunchy cashews. Our frozen Silvanas cookies are crisp cashew meringue with creamy buttercream, coated in crumbs. We also make frozen lumpia packs, gourmet atchara and specialty donuts.",
    ],
    image: { src: "/images/post-4.jpg", alt: "A chocolate Sans Rival cake topped with chopped nuts", width: 1290, height: 1720 },
  },

  menu: {
    label: "Menu",
    title: "Our desserts",
    variant: "list",
    showPrices: false,
    priceNote: "DM us, message us on Facebook or email sansrivalto@gmail.com for current prices.",
    groups: [
      {
        title: "Sans Rival cakes",
        items: [
          { name: "Sans Rival cakes", description: "Layers of crisp cashew meringue, rich buttercream and crunchy cashews, in 9 inch and 6 inch sizes." },
          { name: "Classic" },
          { name: "Ube" },
          { name: "Ube Macapuno" },
          { name: "Mango" },
          { name: "Chocolate" },
          { name: "Bukayo" },
          { name: "Nutella Hazelnut" },
          { name: "Classic Pistachio" },
          { name: "Rocky Road" },
          { name: "Half Ube / Half Classic" },
        ],
      },
      {
        title: "Frozen Silvanas cookies",
        items: [
          { name: "14 flavours, mix and match", description: "Crisp cashew meringue, creamy buttercream and coated in crumbs. Keep frozen, enjoy chilled." },
          { name: "Classic" },
          { name: "Pistachio" },
          { name: "Ube" },
          { name: "Buko Pandan" },
          { name: "Rocky Road" },
          { name: "Nutella Hazelnut" },
          { name: "Matcha" },
          { name: "Mango" },
          { name: "Piñacolada" },
          { name: "Bukayo" },
          { name: "Classic Crème Brûlée" },
          { name: "Tiramisu" },
          { name: "Red Velvet" },
          { name: "Turon" },
        ],
      },
      {
        title: "More Filipino favourites",
        items: [
          { name: "Frozen lumpia packs", description: "20 pcs a bag with red spice vinegar and sweet chili sauce, in pork shanghai, chicken, beef and veggie." },
          { name: "Gourmet atchara", description: "Pickled green papaya with a sweet, tangy and crunchy bite." },
          { name: "Specialty donuts" },
        ],
      },
    ],
    footnote: "Ask about cake slices too.",
  },

  gallery: {
    title: "Cakes and Silvanas",
    items: [
      { src: "/images/post-2.jpg", width: 1290, height: 1720, alt: "A Sans Rival cake topped with piped buttercream swirls and chopped cashews", caption: "Sans Rival cake", href: "https://www.instagram.com/p/Dgq5SS0jIwV/" },
      { src: "/images/post-1.jpg", width: 1290, height: 1720, alt: "Small Sans Rival cakes decorated in purple, cream and green", caption: "Mini Sans Rival cakes", href: "https://www.instagram.com/p/Dgq5SS0jIwV/" },
      { src: "/images/post-4.jpg", width: 1290, height: 1720, alt: "A chocolate Sans Rival cake topped with chopped nuts", caption: "Chocolate Sans Rival", href: "https://www.instagram.com/p/Dgq5SS0jIwV/" },
      { src: "/images/post-5.jpg", width: 2480, height: 3306, alt: "A purple Sans Rival cake with birthday candles", caption: "Birthday Sans Rival", href: "https://www.instagram.com/p/Dgq5SS0jIwV/" },
      { src: "/images/post-6.jpg", width: 3024, height: 4032, alt: "Slices of Sans Rival cake with piped cream on pink plates", caption: "Sans Rival slices", href: "https://www.instagram.com/p/Dgq5SS0jIwV/" },
      { src: "/images/post-10.jpg", width: 2048, height: 2692, alt: "Rows of colourful frozen Silvanas cookies", caption: "Silvanas", href: "https://www.instagram.com/p/DgqmkrxjL24/" },
      { src: "/images/post-8.jpg", width: 727, height: 956, alt: "Pink boxes of assorted Silvanas cookies", caption: "Silvanas boxes", href: "https://www.instagram.com/p/DgqmkrxjL24/" },
      { src: "/images/post-3.jpg", width: 1290, height: 1720, alt: "A Sans Rival cake with yellow fruit topping beside a purple cake", caption: "Fruit topped cake", href: "https://www.instagram.com/p/Dgq5SS0jIwV/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sansrivalto",
    embeds: ["https://www.instagram.com/p/Dgq5SS0jIwV/", "https://www.instagram.com/p/DgqmkrxjL24/", "https://www.instagram.com/p/Dgq5SS0jIwV/"],
  },

  order: {
    label: "Order",
    title: "Order your desserts",
    intro: "DM us on Instagram, message us on Facebook or email sansrivalto@gmail.com to order. Let us know what you would like and your preferred date.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Sans Rival Toronto! I would like to place an order.\nItems:\nPreferred date:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/sansrivalto" },
      { label: "Message on Facebook", href: "https://www.facebook.com/sansrivaltoronto" },
      { label: "Email us", href: "mailto:sansrivalto@gmail.com" },
    ],
    note: "Toronto and GTA, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us on Instagram, message us on Facebook or email sansrivalto@gmail.com to order." },
    { q: "What are Silvanas?", a: "Frozen cookies with crisp cashew meringue and creamy buttercream, coated in crumbs. Keep them frozen and enjoy them chilled." },
    { q: "How many Silvanas flavours are there?", a: "14 flavours, and you can mix and match." },
    { q: "How long have you been baking?", a: "Sans Rival Toronto was established in 2018." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and GTA, ON",
    email: "sansrivalto@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sansrivalto/" },
      { label: "Facebook", href: "https://www.facebook.com/sansrivaltoronto" },
    ],
  },

  seo: {
    title: "Sans Rival Toronto | Sans Rival cakes and Silvanas in Toronto",
    description: "Sans Rival cakes, frozen Silvanas cookies in 14 flavours, lumpia and gourmet atchara from Sans Rival Toronto, making Filipino desserts since 2018.",
    keywords: ["Sans Rival Toronto", "Silvanas Toronto", "Sans Rival cake Toronto", "Filipino desserts GTA", "lumpia Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
