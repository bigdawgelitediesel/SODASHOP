// The site's public address, used for link previews, the sitemap, and canonical tags.
// On Vercel this follows the production domain automatically (jukeboxsoda.com once it is connected).
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://www.jukeboxsoda.com";

export const site = {
  name: "The Jukebox Soda Shop",
  tagline: "It's not just a soda. It's your soundtrack.",
  city: "Rapid City, South Dakota",
  phone: "(605) 490-5383",
  phoneHref: "tel:+16054905383",
  email: "contact@jukeboxsoda.com",
  facebook: "https://www.facebook.com/profile.php?id=61572962648824",
  instagram: "https://www.instagram.com/jukeboxsodashop/",
  originalStore: "https://pepper-rabbit-3jjr.squarespace.com/store",
};

export type Drink = { name: string; mix: string; base?: string; star?: boolean };

export const classicHits: Drink[] = [
  { name: "Another Sip in the Wall", base: "Mountain Dew", mix: "Mountain Dew + Passion Fruit + Strawberry Puree + Orange" },
  { name: "Every Little Sip She Does Is Magic", base: "Diet Mountain Dew", mix: "Mountain Dew + Pomegranate + Grapefruit + Fresh Lime" },
  { name: "Look What You Made Me Dew", base: "Mountain Dew", mix: "Mountain Dew + Blue Raspberry + Coconut", star: true },
  { name: "Born to Slurp Wild", base: "Mountain Dew", mix: "Mountain Dew + Mango Puree + Strawberry", star: true },
  { name: "Sippin' on a Sweet Dream", base: "Mountain Dew", mix: "Mountain Dew + Mango + Watermelon + Coconut Cream + Passion Fruit Popping Pearls" },
  { name: "Dew You Believe in Magic", base: "Mountain Dew", mix: "Mountain Dew + Pineapple + Fresh Lime + Raspberry Puree + Coconut Cream", star: true },
  { name: "Ocean Ice", base: "Sprite", mix: "Sprite + Coconut + Blue Raspberry", star: true },
  { name: "Drink by the Ocean", base: "Sprite", mix: "Sprite + Peach + Strawberry + Vanilla Cream + Peach Popping Pearls" },
  { name: "Oh, Ricky, You're So Fine", base: "Sprite", mix: "Sprite + Fresh Limes + Pomegranate + Cherry", star: true },
  { name: "Life Is But a Cream", base: "Fanta", mix: "Fanta Orange + Vanilla + Cream" },
  { name: "I Wanna Pop with Somebody", base: "Fanta", mix: "Fanta Orange + Strawberry + Strawberry Popping Pearls + Vanilla Cream" },
  { name: "Total Eclipse of the Pop", base: "Dr Pepper", mix: "Dr Pepper + Vanilla + Strawberry Puree + Coconut Cream" },
  { name: "Deep in the Gulp of Texas", base: "Dr Pepper Zero", mix: "Dr Pepper + Vanilla + Coconut Cream", star: true },
  { name: "Cream Berry Rhapsody", base: "Dr Pepper", mix: "Dr Pepper + Raspberry + Vanilla Cream" },
  { name: "Twist You Like a Hurricane", base: "Dr Pepper", mix: "Dr Pepper + Cheesecake + Cherry + Vanilla Cream" },
  { name: "Pour Some Cola on Me", base: "Coke", mix: "Coke + Coconut + Fresh Lime" },
  { name: "Fizzy Like Sunday Morning", base: "Diet Coke", mix: "Coke + Cranberry + Fresh Lime" },
  { name: "Sippin' in the Rain", base: "Coke Zero", mix: "Coke + Pineapple + Peach Puree + Fresh Lime + Coconut Cream", star: true },
  { name: "Good Island Vibrations", base: "Coke", mix: "Coke + Pineapple + Coconut Cream", star: true },
  { name: "Brews Just Wanna Have Fun", base: "Root Beer", mix: "Root Beer + Butterscotch + Toasted Marshmallow + Vanilla Cream" },
  { name: "Sippin with My Crew", base: "Root Beer", mix: "Root Beer + Coconut + Vanilla Cream" },
  { name: "Strawberry Sips Forever", base: "Lemonade", mix: "Lemonade + Mango + Strawberry + Fresh Lime + Coconut" },
  { name: "Purple Reign", base: "Lemonade", mix: "Lemonade + Lavender + Vanilla" },
];

// Classic Hits grouped by soda family on the menu. "Diet X" and "X Zero" fall under X.
export type DrinkGroup = { title: string; variants: string[]; drinks: Drink[] };

const sodaFamily = (base: string) => base.replace(/^Diet /, "").replace(/ Zero$/, "");

// Versions offered for a soda that no drink lists as its base.
const extraVariants: Record<string, string[]> = {
  Sprite: ["Sprite Zero"],
};

export const classicHitGroups: DrinkGroup[] = classicHits.reduce<DrinkGroup[]>((groups, d) => {
  const base = d.base ?? "Other";
  const title = sodaFamily(base);
  let g = groups.find((x) => x.title === title);
  if (!g) groups.push((g = { title, variants: [title], drinks: [] }));
  if (!g.variants.includes(base)) g.variants.push(base);
  g.drinks.push(d);
  return groups;
}, []);

for (const g of classicHitGroups) {
  for (const v of extraVariants[g.title] ?? []) if (!g.variants.includes(v)) g.variants.push(v);
}

export const sugarFreeNote = "Drinks marked with a star can be made completely sugar free, except for the purées, which contain natural sugar.";

export const highNotes: Drink[] = [
  { name: "Hit Me with Your Best Pop", mix: "White Ultra Monster + Mountain Dew + Orange + Passionfruit + Strawberry + Coconut Cream" },
  { name: "Drink Me Up Before You Go Go", mix: "White Ultra Monster + Sprite + Pineapple + Grapefruit + Mango Puree + Coconut Cream" },
  { name: "Lime All Shook Up", mix: "White Ultra Monster + Mountain Dew + Blackberry + Coconut + Fresh Lime + Vanilla Cream" },
  { name: "Blue Suede Chill", mix: "White Ultra Monster + Sprite + Blue Raspberry + Peach + Vanilla Cream", star: true },
  { name: "Jukebox Soldier", mix: "White Ultra Monster + Mountain Dew + Blue Raspberry + Peach + Vanilla Cream", star: true },
  { name: "Orange Creme Fever", mix: "White Ultra Monster + Fanta Orange + Vanilla + Cream" },
];

export const coolRhythms: Drink[] = [
  { name: "Mango in the USA", mix: "Water + Sugar-Free Coconut + Sugar-Free Vanilla + Mango Puree + Coconut Cream", star: true },
  { name: "Here Comes the Breeze", mix: "Water + Sugar-Free Coconut + Sugar-Free Vanilla + Strawberry Puree + Coconut Cream", star: true },
  { name: "Good Hydrations", mix: "Soda Water + Pomegranate + Passion Fruit + Watermelon + Grapefruit" },
  { name: "Bridge Over Chilled Water", mix: "Water + Sugar-Free Vanilla + Sugar-Free Peach + Sugar-Free Pineapple + Fresh Lime + Raspberry Puree", star: true },
  { name: "Hydro Twist", mix: "Soda Water + Pomegranate + Raspberry Puree + Fresh Lime + Coconut Cream", star: true },
];

export const kidsBop: Drink[] = [
  { name: "Twist and Sip", base: "Root Beer", mix: "Root Beer + Toasted Marshmallow + Vanilla Cream + Gummy" },
  { name: "Fruit Soda, Yummy Yummy", base: "Sprite", mix: "Sprite + Lemonade + Strawberry + Gummy" },
  { name: "Baby Shark Fizz", base: "Sprite", mix: "Sprite + Lemonade + Blue Raspberry + Gummy" },
  { name: "Hokie Pokie", base: "Fanta", mix: "Fanta Orange + Vanilla + Gummy" },
];

export const sizes = [
  { label: "Good", oz: "24 oz" },
  { label: "Better", oz: "32 oz" },
  { label: "Best", oz: "44 oz" },
];

export const pricing = [
  { category: "Classic Hits & Cool Rhythms", prices: ["$5.95", "$6.55", "$6.95"] },
  { category: "High Notes", prices: ["$7.95", "$8.55", "$8.95"] },
];

export const kidsPrice = { size: "16 oz", price: "$5.50" };
export const caffeineShot = { label: "Caffeine shots", detail: "100 mg per shot", price: "$1.50 each" };

export const syrupAddIns = {
  price: "$0.50",
  regular: ["Blackberry", "Blue Raspberry", "Butterscotch", "Cheesecake", "Cherry", "Coconut", "Cranberry", "Green Apple", "Guava", "Lavender", "Mango", "Orange", "Passion Fruit", "Peach", "Pineapple", "Pomegranate", "Raspberry", "Red Grapefruit", "Strawberry", "Toasted Marshmallow", "Vanilla", "Watermelon"],
  sugarFree: ["Blue Raspberry", "Cherry", "Coconut", "Peach", "Pineapple", "Pomegranate", "Raspberry", "Strawberry", "Vanilla"],
};

export const extraAddIns = {
  price: "$0.75",
  groups: [
    { name: "Popping Pearls", items: ["Peach", "Passion Fruit", "Strawberry", "Coconut"] },
    { name: "Purees", items: ["Mango", "Peach", "Raspberry", "Strawberry"] },
    { name: "Creams", items: ["Cream", "Vanilla Cream", "Coconut Cream"] },
    { name: "Fresh Fruit", items: ["Fresh Lime"] },
    { name: "Gummy Candies", items: ["Shark", "Frog", "Butterfly"] },
  ],
};

// Backstage Pass drinks are listed alphabetically on the menu.
const byName = (drinks: Drink[]) => [...drinks].sort((a, b) => a.name.localeCompare(b.name));

export const backstage = {
  classicHits: byName([
    { name: "Doctor, Doctor Gimme the Brews", mix: "Dr Pepper + Toasted Marshmallow + Butterscotch + Vanilla Cream" },
    { name: "Sweet Cream Alabama", mix: "Coke + Cheesecake + Cherry + Vanilla Cream" },
    { name: "Cherry Dreams", mix: "Sprite + Cherry + Vanilla + Coconut Cream" },
    { name: "Blue Monday", mix: "Diet Coke + Peppermint + Blue Raspberry + Vanilla Cream" },
    { name: "Oh, Cherry", mix: "Diet Coke + Cherry + Vanilla" },
    { name: "Chunky Monkey (Remembering Anikah)", mix: "Dr Pepper + Pineapple + Strawberry Puree + Vanilla Cream" },
    { name: "Can't Stop the Dark Side", mix: "Coke + Guava + Fresh Lime + Coconut Cream" },
    { name: "Bring Me to the Beach", mix: "Lemonade + Sugar-Free Coconut + Sugar-Free Vanilla + Mango Puree + Coconut Cream" },
    { name: "Sweet Lightning", mix: "Diet Mountain Dew + Sugar-Free Blue Raspberry + Sugar-Free Pineapple + Fresh Lime x2" },
    { name: "Purple Reign", mix: "Lemonade + Lavender + Vanilla" },
    { name: "Man in Blackberry", mix: "Root Beer + Orange + Blackberry + Vanilla Cream" },
    { name: "Sweet Land of Sip-erty", mix: "Sprite + Mango + Peach + Coconut Cream" },
    { name: "Another One Bites the Apple", mix: "Sprite + Green Apple + Blue Raspberry + Vanilla + Fresh Lime" },
    { name: "Spice Up Your Life", mix: "Dr Pepper + Cinnamon Vanilla + Pumpkin Spice" },
  ]),
  highNotes: byName([
    { name: "Sweet Lemonade O' Mine", mix: "Ultra White Monster + Lemonade + Raspberry Puree + Vanilla + Coconut Cream" },
    { name: "Livin' La Vida Mango", mix: "Ultra White Monster + Sprite + Watermelon + Mango + Coconut" },
    { name: "Pocket Full of Citrus", mix: "Ultra White Monster + Mountain Dew + Pineapple + Orange" },
    { name: "Drink Me Amadeus", mix: "Ultra White Monster + Sprite + Cherry + Strawberry + Vanilla Cream" },
    { name: "Can You Feel the Force Tonight", mix: "Ultra White Monster + Mountain Dew + Guava + Strawberry + Coconut Popping Pearls" },
    { name: "Red, White, and Bubbly", mix: "Ultra White Monster + Sprite + Blue Raspberry + Coconut + Strawberry" },
    { name: "Electric Paradise", mix: "Ultra White Monster + Fanta Orange + Pineapple + Raspberry + Coconut Cream" },
    { name: "Oops! I Bit It Again", mix: "Ultra White Monster + Mountain Dew + Green Apple + Watermelon + Fresh Lime" },
  ]),
  coolRhythms: byName([
    { name: "Steal My Sunshine Splash", mix: "Water + Guava + Pineapple + Coconut" },
    { name: "Apple Bottom Sips", mix: "Water + Green Apple + Raspberry + Mango Puree + Vanilla Cream" },
  ]),
};

export const sweetTreats = [
  {
    name: "Cake Pops",
    price: "$3.50",
    unit: "each",
    blurb: "Delicious bites from The Cake Pop Kitchen.",
    listLabel: "Flavors",
    list: ["Dirty Dr Pepper", "Oreo Dirt Pie", "Cookies and Cream", "Birthday Cake", "Fudge Brownie"],
    maker: { name: "The Cake Pop Kitchen", facebook: "https://www.facebook.com/share/1CFEPuqjks/", logo: "/img/cake-pop-kitchen-logo.webp" },
  },
  {
    name: "Apple Tracks",
    price: "$8",
    unit: "",
    blurb: "Fresh apples, sweet toppings. Choose a red or green apple with homemade caramel and one topping included. Additional toppings $0.50 each.",
    listLabel: "Toppings",
    list: ["Mini Chocolate Chips", "Mini M&Ms", "Heath Pieces", "Crushed Oreos", "Mini Marshmallows"],
  },
  {
    name: "Tiny Tunes",
    price: "$5",
    unit: "",
    blurb: "Big cookies. Big smiles.",
    listLabel: "Flavors",
    list: ["Chocolate Chip", "Chocolate Peppermint"],
    maker: { name: "Sugar & Soul Home Bakery", facebook: "https://www.facebook.com/share/1C81hzTDyT/", logo: "/img/sugar-and-soul-logo.webp" },
  },
];

// The seasonal menu section on /menu. Swap the contents when the season changes.
export const seasonalMenu: {
  season: string;
  dates: string;
  drinks: { tag: string; name: string; mix: string; photo?: string }[];
  warmUps: { title: string; sizes: { size: string; price: string }[]; items: { name: string; mix: string }[] };
  treats: { name: string; note?: string }[];
} = {
  season: "Winter Seasonal Menu",
  dates: "December 1, 2026 through March 1, 2027",
  drinks: [
    { tag: "Classic Hit", name: "Jingle Berry Rock", mix: "Coke + Orange + Cranberry + Raspberry" },
    { tag: "Cool Rhythm", name: "Peach on Earth", mix: "Water + Peach Puree + Cinnamon Vanilla + Cream" },
    { tag: "High Note", name: "Livin' La Vida Mango", mix: "Ultra White Monster + Sprite + Mango + Watermelon + Coconut" },
  ],
  warmUps: {
    title: "Warm Ups / Hot Chocolates",
    sizes: [
      { size: "16 oz", price: "$5.50" },
      { size: "24 oz", price: "$6.50" },
    ],
    items: [
      { name: "Pumpkin Spice Baby", mix: "Pumpkin spice, white chocolate, and caramel" },
      { name: "Hazelnuts Roasting on an Open Fire", mix: "Hazelnut, white chocolate, and caramel" },
      { name: "Cinna Bell Rock", mix: "Cinnamon vanilla and caramel" },
      { name: "Rockin' Around the Peppermint Tree", mix: "Peppermint, coconut, vanilla, and cream" },
      { name: "Butterscotch Wonderland", mix: "Toasted marshmallow, butterscotch, and cream" },
    ],
  },
  treats: [
    { name: "Apple Tracks" },
    { name: "Cake Pops" },
    { name: "Tiny Tunes", note: "Chocolate Peppermint" },
  ],
};


export const eventTiers = [
  { name: "Small Party", price: "$300", guests: "50 guests", drinks: "50 drinks (24 oz)", hours: "2 hours", menu: "Classic Hits / Cool Rhythms menu", featured: false },
  { name: "Major Events", price: "$550", guests: "100 guests", drinks: "100 drinks (24 oz)", hours: "2 to 4 hours", menu: "Classic Hits / Cool Rhythms menu", featured: true },
  { name: "Corporate", price: "$1,000", guests: "200 guests", drinks: "200 drinks (24 oz)", hours: "4 to 6 hours", menu: "Classic Hits / Cool Rhythms menu", featured: false },
];

export const eventAddOns = [
  { label: "Additional 25 guests", price: "$150" },
  { label: "Additional 50 guests", price: "$300" },
  { label: "Additional 100 guests", price: "$550" },
  { label: "Extra hour", price: "$50" },
  { label: "Wedding package", price: "Ask us" },
];

export const eventDiscounts = ["Military", "Schools", "First Responders", "Churches"];

export const eventTerms = {
  deposit: "$100",
  depositNote: "A non-refundable deposit is due to schedule the event. The remainder is due 7 days before the event.",
  travel: "A $50 charge is added to events further than 20 miles from Rapid City.",
};

export type TourStop = {
  day: string;
  date: string;
  title: string;
  address?: string;
  time?: string;
  off?: boolean;
  note?: string;
  badge?: string; // label for a day with no stop; defaults to "Day off"
  // Dresses a stop up for a holiday or special day: tinted card, tag, optional note,
  // and a corner decoration (emoji, or Jukey waving when mascot is true).
  holiday?: { label: string; emoji: string; note?: string; decor?: string; mascot?: boolean; bg?: string };
};

export const tourWeek = {
  range: "December 28, 2026 to January 3, 2027",
  poster: "/menus/tour-2026-12-28.webp" as string | null, // this week's poster image in public/menus; null hides it
  stops: [
    { day: "Monday", date: "Dec 28", title: "Jukebox rehearsing for the upcoming tour", off: true },
    { day: "Tuesday", date: "Dec 29", title: "Oyate Health Center", address: "3200 Canyon Lake Dr, Unit 1, Rapid City, SD 57702", time: "7:00 AM to 2:00 PM" },
    { day: "Wednesday", date: "Dec 30", title: "Founders Park", address: "1510 W Omaha St, Rapid City, SD 57701", time: "8:00 AM to 4:00 PM" },
    { day: "Thursday", date: "Dec 31", title: "Founders Park", address: "1510 W Omaha St, Rapid City, SD 57701", time: "8:00 AM to 4:00 PM", holiday: { label: "\u{1F389} New Year's Eve", emoji: "\u{1F389}", note: "Last day to give to the Fill Me Up Before You Go-Go food drive!", bg: "#fff1bd" } },
    { day: "Friday", date: "Jan 1", title: "Happy New Year!", off: true, badge: "Off for New Year's Day", holiday: { label: "\u{1F38A} New Year's Day", emoji: "\u{1F38A}", decor: "\u{1F389} \u{2728}", bg: "#dff3f1" } },
    { day: "Saturday", date: "Jan 2", title: "Founders Park", address: "1510 W Omaha St, Rapid City, SD 57701", time: "8:00 AM to 4:00 PM" },
    { day: "Sunday", date: "Jan 3", title: "Resting between sets", off: true, note: "Hidden Hits with Seeds 4 Light. Drops at 5:00, 6:00, and 7:00 PM." },
  ] as TourStop[],
};

export const products = [
  { slug: "the-echo-vase-cxgb9", name: "The Jukebox T-Shirt", price: "$25.00", image: "/img/prod-tshirt.webp", options: "Sizes S to 2XL", blurb: "Ultra-soft tee with the classic front logo and a bold retro back design." },
  { slug: "the-ember-vessel-wha2j", name: "Jukebox Stud Earrings", price: "$16.00", image: "/img/prod-stud-earrings.webp", options: "", blurb: "Retro vinyl-record studs. Lightweight, fun, and full of personality." },
  { slug: "the-horizon-vase-e4jf3", name: "Jukebox Necklace", price: "$16.00", image: "/img/prod-necklace.webp", options: "Gold or Silver", blurb: "A playful vinyl-record pendant, delicate enough for every day." },
  { slug: "the-solace-vessel-99nyz", name: "Jukebox Dangle Earrings", price: "$22.00", image: "/img/prod-dangle-earrings.webp", options: "Gold or Silver", blurb: "Eye-catching vinyl-record dangles with a pop of vintage charm." },
  { slug: "jukebox-retro-motel-keychains", name: "Retro Motel Keychains", price: "$8.00", image: "/img/prod-keychains.webp", options: "Teal or Yellow", blurb: "Colorful motel-style keychains with our signature jukebox logo." },
];

export const hiddenHitsDrops = [
  { hit: "Hit #1", time: "5:00 PM" },
  { hit: "Hit #2", time: "6:00 PM" },
  { hit: "Hit #3", time: "7:00 PM" },
];

// Pop-up shown every time the site is opened or reloaded, until `expires` passes.
// Set to null when there is nothing to announce.
export type Announcement = {
  id: string;
  kicker: string;
  title: string;
  lines: { label: string; text: string }[];
  link: { href: string; label: string };
  starts?: string; // optional ISO time; the pop-up waits until then
  expires: string; // ISO time; Rapid City is UTC-6 in summer (MDT), UTC-7 in winter (MST)
};

// Pop-ups, shown one at a time: the first one whose window (starts..expires) includes now.
// Remove old entries once they have expired.
export const announcements: Announcement[] = [];


// Charity drive shown on the home page under the tour strip. Set to null to hide it.
export const charityDrive: { title: string; partner: string; blurb: string; ways: string[]; link: string; button: string; image: string; endsLabel: string; ends: string; progress?: { label: string; image: string; alt: string } } | null = {
  title: "Fill Me Up Before You Go\u2011Go", // non-breaking hyphen keeps "Go-Go" together
  partner: "Lean on Me x Rapid City Area Schools",
  blurb: "Lean on Me is the heart behind The Jukebox Soda Shop. Our drive is raising support for the Rapid City Area Schools food pantry, and every gift helps fill it up.",
  ways: [
    "Bring canned goods and non-perishable food to the Jukebox trailer",
    "Donate in person at the trailer window",
    "Give online with the button below",
  ],
  link: "https://square.link/u/gy5U1zcN?src=sheet",
  button: "Give to the drive",
  image: "/img/fill-me-up-drive.webp",
  endsLabel: "Runs through December 31",
  ends: "2027-01-01T07:00:00Z", // the section hides itself after 11:59 PM Dec 31 in Rapid City (MST)
  // Latest progress graphic, shown under the drive card. Replace image + label for each update.
  progress: {
    label: "Updated as of Dec 28",
    image: "/img/fill-me-up-progress-2026-12-28.webp",
    alt: "Fill Me Up Before You Go-Go progress update: $145 of $500 in monetary donations (29% of goal, $355 to go). 136 of 250 pantry items collected (54% of goal, 114 to go). Over halfway to the pantry item goal! Donate at The Jukebox or online. Last day to donate: December 31.",
  },
};

// Lean on Me: the heart behind The Jukebox Soda Shop. Community initiatives shown on /lean-on-me,
// newest first. While a drive is running, `charityDrive` above also shows it on the home page.
export type Initiative = {
  title: string;
  partner: string;
  dates: string;
  status: "active" | "completed";
  summary: string;
  results?: { value: string; label: string }[];
  image: string;
  imageAlt: string;
};

export const leanOnMeInitiatives: Initiative[] = [
  {
    title: "Fill Me Up Before You Go\u2011Go",
    partner: "Rapid City Area Schools",
    dates: "December 2026",
    status: "completed",
    summary: "Our December food and fund drive for the Rapid City Area Schools food pantry program. Customers brought pantry items to the trailer, gave at the window, and donated online.",
    results: [
      { value: "$150", label: "raised" },
      { value: "158", label: "pantry items collected" },
    ],
    image: "/img/fill-me-up-final-totals.webp",
    imageAlt: "Fill Me Up Before You Go-Go final totals: $150 raised and 158 pantry items collected, benefiting the Rapid City Area Schools food pantry program. Thank you for helping us make a difference!",
  },
];
