import { CheckCircle2, Circle, LockKeyhole, MapPinned } from "lucide-react";
import type { CivicLayer } from "@/lib/layers/types";

export function LayerList({
  layers,
  enabledLayerIds,
  onToggle
}: {
  layers: CivicLayer[];
  enabledLayerIds: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      {layers.map((layer) => {
        const enabled = enabledLayerIds.includes(layer.id);
        return (
          <button
            key={layer.id}
            type="button"
            onClick={() => onToggle(layer.id)}
            className={`w-full rounded-lg border p-3 text-left transition ${
              enabled
                ? "border-tide/55 bg-tide/10"
                : "border-white/10 bg-white/[0.035] hover:border-white/25"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: layer.color }} />
                  <span className="truncate text-sm font-semibold text-reef">{layer.name}</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-fog">{layer.description}</p>
              </div>
              {enabled ? <CheckCircle2 className="shrink-0 text-tide" size={18} /> : <Circle className="shrink-0 text-fog" size={18} />}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              <Badge icon={<MapPinned size={12} />} text={layer.geometry} />
              <Badge icon={<LockKeyhole size={12} />} text={layer.privacy} />
            </div>
          </button>
        );
      })}
    </div>
  );
}

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-1 text-fog">
      {icon}
      {text}
    </span>
  );
}
