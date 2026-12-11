/** Sample hot lanes (isSample: true, no rates). Replace via admin in Phase 5. */
export type LaneStatus = "hot" | "filling" | "booked";
export type PickupDay = "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";

export type HotLane = {
  id: string;
  origin: string;
  destination: string;
  equipment: string; // equipment slug
  pickupDay: PickupDay;
  status: LaneStatus;
  /** Optional per-mile rate label. Never invent; only set from admin. */
  ratePerMile?: string;
  note: string;
  isSample: boolean;
};

/** Static for now (no Date in render paths). Real value comes from the latest admin edit. */
export const hotLanesUpdatedIso = "2026-12-08";
export const hotLanesUpdatedLabel = "Updated Dec 8, 2026";

export const hotLanes: HotLane[] = [
  { id: "chi-atl", origin: "Chicago, IL", destination: "Atlanta, GA", equipment: "dry-van", pickupDay: "MON", status: "hot", note: "Consumer goods, steady weekly volume.", isSample: true },
  { id: "dal-hou", origin: "Dallas, TX", destination: "Houston, TX", equipment: "dry-van", pickupDay: "TUE", status: "filling", note: "Short Texas Triangle run, easy reloads.", isSample: true },
  { id: "fre-chi", origin: "Fresno, CA", destination: "Chicago, IL", equipment: "reefer", pickupDay: "WED", status: "hot", note: "Produce out of the Central Valley.", isSample: true },
  { id: "mia-nyc", origin: "Miami, FL", destination: "Newark, NJ", equipment: "reefer", pickupDay: "THU", status: "filling", note: "Florida to Northeast, plan the backhaul early.", isSample: true },
  { id: "pit-hou", origin: "Pittsburgh, PA", destination: "Houston, TX", equipment: "flatbed", pickupDay: "FRI", status: "booked", note: "Steel and machinery to the Gulf Coast.", isSample: true },
  { id: "mid-den", origin: "Midland, TX", destination: "Denver, CO", equipment: "hotshot", pickupDay: "MON", status: "hot", note: "Oilfield and rush freight.", isSample: true },
];
