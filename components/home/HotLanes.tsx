import { Button, Chip, Section, SectionHeading } from "@/components/ui";
import { hotLanes, hotLanesUpdatedIso, hotLanesUpdatedLabel } from "@/lib/hot-lanes.seed";
import { equipment } from "@/lib/equipment";
import { getSettings } from "@/lib/settings";
import { HotLanesBoard, type LaneView } from "./HotLanesBoard";

export async function HotLanes() {
  const settings = await getSettings();
  const lanes: LaneView[] = hotLanes.map((l) => {
    const e = equipment.find((x) => x.slug === l.equipment);
    const name = e?.name ?? l.equipment;
    return {
      ...l,
      equipmentName: name,
      equipmentShort: (e?.slug === "flatbed" ? "Flatbed" : name).toUpperCase(),
      specLine: e?.specLine ?? name,
      typicalFreight: e?.typicalFreight ?? "",
    };
  });
  const anySample = hotLanes.some((l) => l.isSample);
  // Rates stay hidden unless the setting is on AND a lane actually carries a rate.
  const showRates = settings.showLaneRates && hotLanes.some((l) => l.ratePerMile);

  return (
    <Section tone="dark" id="hot-lanes" label="Hot lanes this week" labelledBy="lanes-title">
      <div className="flex flex-wrap items-end gap-4">
        <SectionHeading id="lanes-title" title="Hot lanes this week" intro="A look at the lanes our desk is working right now. Tap a lane to see details." />
        {anySample && <Chip className="mb-2">Example lanes</Chip>}
      </div>
      <HotLanesBoard lanes={lanes} rates={showRates} updatedLabel={hotLanesUpdatedLabel} updatedIso={hotLanesUpdatedIso} />
      <div className="mt-4 space-y-1 font-mono text-xs uppercase tracking-wider text-mute">
        {anySample && <p>Example lanes shown for illustration. You see the rate and terms before you approve any load.</p>}
        {showRates && <p>Rates move daily. Shown for reference only, not a quote.</p>}
      </div>
      <div className="mt-10"><Button href="/dispatch-fit">See if we fit your operation</Button></div>
    </Section>
  );
}
