type Tone = "gold" | "blue" | "green";

const tones: Record<Tone, string> = {
  gold: "border-civic/45 bg-civic/15 text-civic",
  blue: "border-tide/45 bg-tide/15 text-tide",
  green: "border-emerald-300/45 bg-emerald-300/15 text-emerald-200"
};

export function StatusPill({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>
      {label}
    </span>
  );
}
