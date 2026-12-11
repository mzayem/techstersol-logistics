import { US_HUB_XY, US_REGION_XY } from "./us-dot-map";

/** Regions shared by About, Dispatch Fit step 4 and the lane map. */
export type Region = {
  id: "midwest" | "texas-gulf" | "southeast" | "northeast" | "west";
  name: string;
  description: string;
  hubs: string[]; // hub cities
  /** Centroid in the dot-map coordinate space (lib/us-dot-map.ts). */
  map: readonly [number, number];
  /** Hub city positions in the same space. */
  hubMap: ReadonlyArray<{ name: string; xy: readonly [number, number] }>;
};

type RegionBase = Omit<Region, "map" | "hubMap">;
const base: RegionBase[] = [
  { id: "midwest", name: "Midwest Corridor", description: "Manufacturing, agriculture and distribution freight moves in every direction through the heartland. Many lanes here connect the coasts, so plan around where you want to end up.", hubs: ["Chicago", "Indianapolis", "Columbus", "Kansas City"] },
  { id: "texas-gulf", name: "Texas & Gulf South", description: "Energy, petrochemical and consumer freight moves through ports and large distribution hubs. Heat, distance and port schedules all matter here.", hubs: ["Dallas", "Houston", "San Antonio", "New Orleans"] },
  { id: "southeast", name: "Southeast & Florida", description: "Retail, food and building-supply freight moves through busy distribution centers and ports. Florida lanes often need extra planning for backhauls.", hubs: ["Atlanta", "Jacksonville", "Miami", "Charlotte"] },
  { id: "northeast", name: "Northeast Corridor", description: "Dense markets, tight delivery windows and heavy traffic define freight here. Appointment times and tolls deserve extra attention.", hubs: ["New York", "Newark", "Philadelphia", "Boston"] },
  { id: "west", name: "West Coast & Rockies", description: "Port, produce and manufactured goods move long distances across mountain and desert routes. Weather and fuel costs shape the plan.", hubs: ["Los Angeles", "Phoenix", "Denver", "Seattle"] },
];

export const regions: Region[] = base.map((r) => ({
  ...r,
  map: US_REGION_XY[r.id],
  hubMap: r.hubs.map((h) => ({ name: h, xy: US_HUB_XY[h] })),
}));

export const anywhereRegion = { id: "anywhere", name: "Anywhere in the lower 48" } as const;

/** Dispatch Fit step 4 options (regions + anywhere). */
export const regionOptions = [...regions.map((r) => r.name), anywhereRegion.name];
