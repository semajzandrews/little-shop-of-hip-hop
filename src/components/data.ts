// Verified facts only (Google Places + the shop's own listings + recon).
// Hours per Google Places live data. Socials owner-confirmed exact.

export const SHOP = {
  name: "Little Shop of Hip-Hop",
  owner: 'Ron "Boogie" Brown',
  addressLine: "111 South Orange Ave",
  cityLine: "South Orange, NJ 07079",
  phone: "(973) 393-3166",
  phoneHref: "tel:+19733933166",
  rating: "4.7",
  ratingCount: "19",
  instagram: "https://www.instagram.com/littleshopofhiphop/",
  facebook: "https://www.facebook.com/littleshopofhiphop/",
  mapsQuery: "Little Shop of Hip-Hop, 111 S Orange Ave, South Orange, NJ 07079",
};

export const HOURS = [
  { d: "Mon", h: "12 – 7" },
  { d: "Tue", h: "12 – 7" },
  { d: "Wed", h: "12 – 7" },
  { d: "Thu", h: "12 – 7" },
  { d: "Fri", h: "12 – 7" },
  { d: "Sat", h: "12 – 7" },
  { d: "Sun", h: "Closed" },
];

// The lookbook. Captions describe the styling, never an invented inventory claim.
export type Look = {
  n: string;
  img: string;
  alt: string;
  name: string;
  line: string;
};

export const LOOKS: Look[] = [
  {
    n: "01",
    img: "/images/look-vest.jpg",
    alt: "Young man in a utility vest layered over a long tee and cargo pants with Jordans, mid-stride",
    name: "The Layer Game",
    line: "Vest over tee over thermal. Build the fit up, piece by piece.",
  },
  {
    n: "02",
    img: "/images/look-night.jpg",
    alt: "Woman in a bucket hat and bomber jacket on a train platform under warm lights at night",
    name: "After Six",
    line: "When the Avenue lights up, the fit should too. Open late for a reason.",
  },
  {
    n: "03",
    img: "/images/look-hoodie.jpg",
    alt: "Man in a heavyweight black hoodie, beanie and chain leaning against a window",
    name: "Heavyweight",
    line: "A hoodie with real weight to it. The chain is up to you.",
  },
  {
    n: "04",
    img: "/images/look-allblack.jpg",
    alt: "Man in an all-black oversized tee and cargo pants with a fitted cap, arms crossed",
    name: "All Black Everything",
    line: "The uniform. Never loud, never not clean.",
  },
  {
    n: "05",
    img: "/images/look-duo.jpg",
    alt: "A young man and woman in matching graphic tees and baggy denim shorts on a city street",
    name: "His and Hers",
    line: "Pull up together. We carry the men's and the women's side by side.",
  },
  {
    n: "06",
    img: "/images/look-track.jpg",
    alt: "Man in a striped track jacket and joggers with an NYC cap on a city overpass",
    name: "Trackside",
    line: "Throwback track jacket, fresh laces. The classics still run it.",
  },
];

export const TICKER = [
  "Open late, six days",
  "Men's + women's",
  "Walk-ins welcome",
  "Cards accepted",
  "In the heart of South Orange",
  "Real hip-hop, real people",
];
