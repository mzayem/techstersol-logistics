import { Card } from "@/components/ui";

/** Suspense fallback while the form (and ?equipment= preselect) loads. */
export function StartArea() {
  return (
    <Card>
      <h2 className="font-display text-3xl uppercase">Start your profile</h2>
      <p className="mt-3 text-mute">Loading the Dispatch Fit form…</p>
    </Card>
  );
}
