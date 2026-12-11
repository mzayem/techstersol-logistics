/** Single source for the 6 equipment types. Copy from the website copy doc. */
export type SpecRow = { label: string; detail: string };

export type Equipment = {
  slug: "dry-van" | "reefer" | "flatbed" | "power-only" | "box-truck" | "hotshot";
  number: string; // "01"
  name: string;
  specLine: string; // eyebrow / card spec line
  shortSpec: string; // compact spec line used on home cards
  description: string; // one-sentence card description (home)
  servicesDescription: string; // /services card description
  tagline: string; // detail page description under H1
  seoTitle: string;
  metaDescription: (phone: string) => string;
  howWeDispatch: string;
  whatWeHandle: string[];
  specSheetTitle: string;
  specRows: SpecRow[];
  /** Spec-sheet tab fields (home + /services tabs) */
  payload: string;
  capacity: string;
  typicalFreight: string;
  corridors: string;
  insurance: string;
  otherEquipment: Equipment["slug"][];
};

export const specDisclaimer =
  "Figures are industry-typical and vary by truck, trailer and broker.";
export const specDisclaimerLong =
  "Figures are industry-typical and vary by truck, trailer and broker. Always confirm limits for your own equipment.";

export const equipment: Equipment[] = [
  {
    slug: "dry-van", number: "01", name: "Dry Van",
    specLine: "53′ enclosed dry van", shortSpec: "53′ enclosed dry van",
    description: "Steady freight and wide lane options, with rates negotiated on every load instead of accepted as posted.",
    servicesDescription: "Steady freight and wide lane options, with rates negotiated on every load.",
    tagline: "Steady freight, planned runs and a dispatcher who negotiates every rate.",
    seoTitle: "Dry Van Dispatch for Owner-Operators",
    metaDescription: (p) => `Dry van dispatch for owner-operators and small fleets. Connected runs, backhauls planned early, rate negotiation on every load. Call ${p}.`,
    howWeDispatch: "Dry van is the backbone of retail and consumer freight. Most loads move packaged goods between distribution centers on predictable schedules. That makes it a good fit for connected runs instead of one-off bookings. We build your week as a chain: a load out, a backhaul lined up, and a next pickup close to where you unload. We negotiate the rate on every load, check appointment types before you accept, and keep you moving without forcing a load on you.",
    whatWeHandle: [
      "Triangle routing to cut empty miles",
      "Drop-and-hook and live-load scheduling",
      "Backhaul planned before you reach the receiver",
      "Detention tracked from your check-in time",
    ],
    specSheetTitle: "53′ enclosed dry van",
    specRows: [
      { label: "Payload", detail: "Up to about 45,000 lbs" },
      { label: "Capacity", detail: "Up to 26 standard pallets, about 3,800 cu ft" },
      { label: "Typical freight", detail: "Retail goods, packaged electronics, dry food, apparel, paper products" },
      { label: "Common corridors", detail: "Midwest ↔ Southeast, Texas Triangle, I-95 Eastern Seaboard" },
      { label: "Insurance", detail: "Brokers commonly ask for $1M auto liability + $100K cargo" },
    ],
    payload: "Up to ~45,000 lbs",
    capacity: "Up to 26 pallets, ~3,800 cu ft",
    typicalFreight: "Retail goods, packaged electronics, dry food, apparel, paper",
    corridors: "Midwest ↔ Southeast, Texas Triangle, I-95",
    insurance: "$1M auto liability + $100K cargo",
    otherEquipment: ["reefer", "flatbed", "power-only"],
  },
  {
    slug: "reefer", number: "02", name: "Reefer",
    specLine: "53′ temperature-controlled reefer", shortSpec: "53′ temperature-controlled reefer",
    description: "Temperature-sensitive freight matched to your schedule, with detention and delays documented and pursued.",
    servicesDescription: "Temperature-sensitive freight matched to your schedule, with delays documented and detention pursued.",
    tagline: "Temperature-sensitive freight, booked with the details confirmed up front.",
    seoTitle: "Reefer Dispatch for Owner-Operators",
    metaDescription: (p) => `Reefer dispatch that confirms temps, appointments and lumper fees before you roll. Dedicated dispatcher, rate negotiation on every load. Call ${p}.`,
    howWeDispatch: "Reefer freight is produce, meat, dairy and pharmaceuticals. Appointments are tight. Temperature settings matter. Lumper fees can catch a driver off guard at the dock. So we confirm all of it with the broker before you roll, not after. We negotiate the rate on every load, including seasonal produce pricing when demand swings. Your dedicated dispatcher checks in during the haul, so problems get handled early and you stay focused on the road.",
    whatWeHandle: [
      "Seasonal produce rate negotiation",
      "Temperature requirements verified with the broker before booking",
      "Check-calls throughout the load",
      "Lumper fees pre-authorized, so you aren’t paying at the dock",
    ],
    specSheetTitle: "53′ temperature-controlled reefer",
    specRows: [
      { label: "Payload", detail: "Up to about 43,500 lbs" },
      { label: "Temperature range", detail: "Typically −20°F to 75°F" },
      { label: "Typical freight", detail: "Fresh fruit and vegetables, beef, poultry, frozen goods, pharmaceuticals" },
      { label: "Common corridors", detail: "California Central Valley → Midwest & East Coast, Florida → Northeast, Texas corridor" },
      { label: "Insurance", detail: "$100K+ cargo with reefer breakdown coverage" },
    ],
    payload: "Up to ~43,500 lbs",
    capacity: "Typically −20°F to 75°F",
    typicalFreight: "Produce, beef, poultry, frozen goods, pharma",
    corridors: "CA Central Valley → Midwest/East, FL → Northeast, Texas",
    insurance: "$100K+ cargo with reefer breakdown cover",
    otherEquipment: ["flatbed", "power-only", "box-truck"],
  },
  {
    slug: "flatbed", number: "03", name: "Flatbed & Step Deck",
    specLine: "48′ / 53′ flatbed & step deck", shortSpec: "48′/53′ flatbed & step deck",
    description: "Open-deck loads matched to your trailer, with the right brokers and the details checked before you commit.",
    servicesDescription: "Open-deck loads matched to your trailer, with load details checked before you commit.",
    tagline: "Open-deck freight where tarps, chains and straps get paid for, not given away.",
    seoTitle: "Flatbed & Step Deck Dispatch",
    metaDescription: (p) => `Flatbed and step deck dispatch with tarp pay in the rate confirmation and securement reviewed first. Dedicated dispatcher. Call ${p}.`,
    howWeDispatch: "Flatbed freight is building materials, steel, machinery and oversized pieces. The work goes beyond driving. You tarp, chain, strap and sometimes handle permits. That work should be paid. We negotiate tarp pay into the rate confirmation, and we review securement and dimension requirements before you accept. For oversize loads, we confirm the details with the broker before booking. You see the full picture first, then you decide.",
    whatWeHandle: [
      "Tarp pay negotiated into the rate confirmation",
      "Step deck, lowboy and standard 48′/53′ flatbed support",
      "Securement and dimension requirements reviewed before you accept",
      "Oversize details confirmed with the broker before booking",
    ],
    specSheetTitle: "48′ / 53′ flatbed & step deck",
    specRows: [
      { label: "Payload", detail: "Up to about 48,000 lbs" },
      { label: "Deck", detail: "Open deck, side-loadable. Step deck carries taller freight, up to about 10′ 2″" },
      { label: "Typical freight", detail: "Structural steel, lumber, machinery, HVAC units, concrete pipe" },
      { label: "Common corridors", detail: "Rust Belt, Gulf Coast industrial, Pacific Northwest timber routes" },
      { label: "Insurance", detail: "$100K–$250K cargo, depending on freight value" },
    ],
    payload: "Up to ~48,000 lbs",
    capacity: "Open deck; step deck takes freight up to ~10′ 2″",
    typicalFreight: "Steel, lumber, machinery, HVAC units, concrete pipe",
    corridors: "Rust Belt, Gulf Coast industrial, Pacific NW timber",
    insurance: "$100K–$250K cargo",
    otherEquipment: ["power-only", "box-truck", "hotshot"],
  },
  {
    slug: "power-only", number: "04", name: "Power Only",
    specLine: "Tractor only (bobtail)", shortSpec: "Tractor only (bobtail)",
    description: "Drop-and-hook and trailer-pool work for drivers who bring the tractor, with pickup details confirmed up front.",
    servicesDescription: "Drop-and-hook and trailer-pool work for drivers who bring the tractor.",
    tagline: "Run your tractor on someone else’s trailer, with no trailer cost on your books.",
    seoTitle: "Power Only Dispatch for Tractor Owners",
    metaDescription: (p) => `Power only dispatch for owner-operators with no trailer of their own. Drop-and-hook freight, interchange paperwork handled. Call ${p}.`,
    howWeDispatch: "Power only means you bring the tractor and hook to a trailer owned by a shipper, broker or another carrier. You carry no trailer purchase, lease or maintenance cost. Most of this freight is drop-and-hook, which keeps turns quick and idle time low. It suits regional runs and hub-to-hub lanes. We find the loads, negotiate every rate, and handle the trailer interchange paperwork, so you can drop one trailer and pick up the next without delay.",
    whatWeHandle: [
      "No trailer maintenance or lease costs",
      "Drop-and-hook freight with shipper and broker trailers",
      "Trailer interchange agreements handled",
      "Quick-turn regional and hub-to-hub runs",
    ],
    specSheetTitle: "Tractor only (bobtail)",
    specRows: [
      { label: "Gross weight", detail: "Up to 80,000 lbs GVW, depending on the trailer" },
      { label: "Trailers pulled", detail: "53′ dry vans, reefers, containers and specialty chassis" },
      { label: "Typical freight", detail: "Pre-loaded trailers, port intermodal drayage, disaster-response trailers" },
      { label: "Common corridors", detail: "Regional hub-to-hub, dedicated distribution centers" },
      { label: "Insurance", detail: "Trailer interchange coverage plus $1M auto liability" },
    ],
    payload: "Up to 80,000 lbs GVW",
    capacity: "Pulls 53′ vans, reefers, containers, chassis",
    typicalFreight: "Pre-loaded trailers, port drayage, disaster-response trailers",
    corridors: "Regional hub-to-hub, distribution centers",
    insurance: "Trailer interchange + $1M auto liability",
    otherEquipment: ["box-truck", "hotshot", "dry-van"],
  },
  {
    slug: "box-truck", number: "05", name: "Box Truck",
    specLine: "26′ straight truck, CDL or non-CDL", shortSpec: "26′ straight truck, CDL or non-CDL",
    description: "Local, regional and expedited freight for straight trucks, planned around your route and your home time.",
    servicesDescription: "Local, regional and expedited freight planned around your route and home time.",
    tagline: "Metro, final-mile and expedited freight matched to what your truck can carry.",
    seoTitle: "Box Truck Dispatch, CDL & Non-CDL",
    metaDescription: (p) => `Box truck dispatch for 26′ straight trucks, CDL or non-CDL. Expedited and metro freight, liftgate pay negotiated. Call ${p}.`,
    howWeDispatch: "Box truck freight is metro and final-mile commercial work, plus expedited runs a big rig can’t do efficiently. The match matters. We check each load against your weight class, dimensions and liftgate before we book it. Extra services like liftgate use and pallet-jack work are real labor, so we negotiate them into the rate. Whether you hold a CDL or not, your dispatcher keeps the loads fitted to your truck and your schedule.",
    whatWeHandle: [
      "Liftgate and pallet-jack accessorials negotiated",
      "Expedited and overnight freight",
      "Dock-high and ground-level deliveries",
      "Loads matched to CDL and non-CDL weight classes",
    ],
    specSheetTitle: "26′ straight truck, CDL or non-CDL",
    specRows: [
      { label: "Payload", detail: "About 10,000–12,000 lbs" },
      { label: "Capacity", detail: "About 1,700 cu ft, typically 12 standard pallets" },
      { label: "Typical freight", detail: "Final-mile commercial, furniture, medical supplies, auto parts" },
      { label: "Typical range", detail: "Regional runs, commonly 300–600 miles" },
      { label: "Insurance", detail: "Commonly $1M auto liability + $100K cargo" },
    ],
    payload: "~10,000–12,000 lbs",
    capacity: "~1,700 cu ft, ~12 pallets",
    typicalFreight: "Final-mile commercial, furniture, medical supplies, auto parts",
    corridors: "Regional, commonly 300–600 miles",
    insurance: "$1M auto liability + $100K cargo",
    otherEquipment: ["hotshot", "dry-van", "reefer"],
  },
  {
    slug: "hotshot", number: "06", name: "Hotshot",
    specLine: "Class 3–5 dually + 40′ gooseneck", shortSpec: "Class 3–5 dually + 40′ gooseneck",
    description: "Time-sensitive and smaller-lot freight, booked with rates that account for your equipment and your costs.",
    servicesDescription: "Time-sensitive and smaller-lot freight, booked with rates that reflect your costs.",
    tagline: "Urgent and partial freight for dually and gooseneck rigs, checked against your limits first.",
    seoTitle: "Hotshot Dispatch for Owner-Operators",
    metaDescription: (p) => `Hotshot dispatch for dually and gooseneck operators. Partial loads stacked, weight limits checked, urgent freight booked. Call ${p}.`,
    howWeDispatch: "Hotshot freight is partial loads, hard weight limits and urgent deliveries. Time matters, and so does staying legal on weight. We check weight and deck limits before we book, so you never learn a load is wrong at the shipper. Where it makes sense, we stack partials to fill your deck and lift your earnings per trip. We negotiate every rate, and we know the oilfield lanes where hotshot demand runs steady.",
    whatWeHandle: [
      "Oil and gas equipment freight in TX, OK, NM and ND",
      "Partial and LTL load stacking",
      "Expedited, time-critical deliveries",
      "Weight and deck limits checked before booking",
    ],
    specSheetTitle: "Class 3–5 dually + 40′ gooseneck",
    specRows: [
      { label: "Payload", detail: "About 16,500–20,000 lbs" },
      { label: "Deck", detail: "40′ gooseneck with dovetail and ramps" },
      { label: "Typical freight", detail: "Oilfield pipe, compact tractors, construction components, rush cargo" },
      { label: "Common corridors", detail: "Permian Basin (TX/NM), Bakken (ND), Midwest manufacturing hubs" },
      { label: "Insurance", detail: "Per broker requirements. Ask us what your loads need" },
    ],
    payload: "~16,500–20,000 lbs",
    capacity: "40′ gooseneck, dovetail and ramps",
    typicalFreight: "Oilfield pipe, compact tractors, construction parts, rush cargo",
    corridors: "Permian Basin, Bakken, Midwest manufacturing",
    insurance: "Per broker requirements",
    otherEquipment: ["dry-van", "reefer", "flatbed"],
  },
];

export const equipmentBySlug = Object.fromEntries(
  equipment.map((e) => [e.slug, e]),
) as Record<Equipment["slug"], Equipment>;

export function getEquipment(slug: string): Equipment | undefined {
  return equipment.find((e) => e.slug === slug);
}

/** Accepts the dispatch-fit copy alias "flatbed-step-deck" too. */
export function resolveEquipmentSlug(input: string | null | undefined): Equipment["slug"] | undefined {
  if (!input) return undefined;
  if (input === "flatbed-step-deck") return "flatbed";
  return getEquipment(input)?.slug;
}

export function otherEquipmentFor(e: Equipment): Equipment[] {
  return e.otherEquipment.map((s) => equipmentBySlug[s]);
}

export const dispatchFitHref = (slug?: Equipment["slug"]) =>
  slug ? `/dispatch-fit?equipment=${slug}` : "/dispatch-fit";

/** "Back office, handled" / "Included with every truck" (10 items). */
export const backOfficeItems = [
  "Load searching & booking",
  "Rate negotiation on every load",
  "Broker setup packets",
  "Certificate of insurance requests",
  "Rate confirmation review",
  "Invoicing & BOL processing",
  "Factoring submissions",
  "Detention, layover & TONU claims",
  "Check-calls & broker updates",
  "Lane & home-time planning",
];
