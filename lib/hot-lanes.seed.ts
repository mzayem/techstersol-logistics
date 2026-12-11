/** Types for the hot lanes board. Data lives in data/hot-lanes.json. */
export type LaneStatus = "hot" | "booking" | "filling" | "booked";
export type PickupDay = "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";

export type HotLane = {
  id: string;
  origin: string;
  destination: string;
  equipment: string; // equipment slug
  pickupDay: PickupDay;
  status: LaneStatus;
  /** Optional per-mile rate label. Sample values only, flagged by isSample. */
  ratePerMile?: string;
  note: string;
  isSample: boolean;
};

import data from "@/data/hot-lanes.json";

/** Edit data/hot-lanes.json to change the board everywhere. */
export const hotLanesUpdatedIso = data.updated.iso;
export const hotLanesUpdatedLabel = data.updated.label;
export const hotLanes = data.lanes as HotLane[];
