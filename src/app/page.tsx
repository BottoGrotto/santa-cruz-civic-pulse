"use client";

import { AlertTriangle, Database, Eye, EyeOff, Github, Info, Layers3, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CivicMap } from "@/components/CivicMap";
import { LayerList } from "@/components/LayerList";
import { StatusPill } from "@/components/StatusPill";
import { layerRegistry } from "@/lib/layers/registry";
import { publicGisLayers } from "@/lib/layers/selectors";

export default function Home() {
  const [enabledLayerIds, setEnabledLayerIds] = useState<string[]>(
    publicGisLayers.map((layer) => layer.id)
  );

  const enabledLayers = useMemo(
    () => layerRegistry.filter((layer) => enabledLayerIds.includes(layer.id)),
    [enabledLayerIds]
  );

  const metrics = useMemo(() => {
    const publicCount = layerRegistry.filter((layer) => layer.sourceKind === "public-gis").length;
    const aggregatedCount = layerRegistry.filter((layer) => layer.privacy === "aggregated").length;
    return { publicCount, aggregatedCount };
  }, []);

  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b border-white/10 bg-harbor/88 px-4 py-3 backdrop-blur md:px-6">
        <div className="mx-auto flex max-w-[1800px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-normal text-reef md:text-2xl">
                Santa Cruz Civic Pulse
              </h1>
              <StatusPill label="v0.1.0 Public GIS Prototype" tone="gold" />
              <StatusPill label="No CRSP feed connected" tone="blue" />
            </div>
            <p className="mt-1 max-w-3xl text-sm text-fog">
              Public data, mapped for civic accountability. This prototype uses public City GIS
              services only and does not represent official CRSP service-request records.
            </p>
          </div>
          <a
            href="https://github.com/bottogrotto/santa-cruz-civic-pulse"
            className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3 py-2 text-sm text-reef hover:border-tide/70 hover:text-tide"
          >
            <Github size={16} />
            bottogrotto GitHub
          </a>
        </div>
      </header>

      <section className="grid flex-1 grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)_330px]">
        <aside className="order-2 border-r border-white/10 bg-harbor/72 p-4 lg:order-1 lg:h-[calc(100vh-85px)] lg:overflow-y-auto">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-tide">
                Layer Control
              </h2>
              <p className="mt-1 text-xs text-fog">Toggle public GIS layers and privacy-safe views.</p>
            </div>
            <Layers3 className="text-civic" size={22} />
          </div>
          <LayerList
            layers={layerRegistry}
            enabledLayerIds={enabledLayerIds}
            onToggle={(id) =>
              setEnabledLayerIds((current) =>
                current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
              )
            }
          />
        </aside>

        <section className="order-1 min-h-[62vh] lg:order-2 lg:h-[calc(100vh-85px)]">
          <CivicMap layers={enabledLayers} />
        </section>

        <aside className="order-3 border-l border-white/10 bg-harbor/72 p-4 lg:h-[calc(100vh-85px)] lg:overflow-y-auto">
          <div className="space-y-3">
            <Panel title="Project Status" icon={<Info size={18} />}>
              <p className="text-sm text-fog">
                v0.1.0 is a public GIS prototype. CRSP readiness is built into the data model, but
                CRSP records are not loaded, inferred, or simulated.
              </p>
            </Panel>

            <div className="grid grid-cols-2 gap-3">
              <MetricCard label="Public GIS layers" value={metrics.publicCount} icon={<Database size={18} />} />
              <MetricCard label="Aggregated views" value={metrics.aggregatedCount} icon={<ShieldCheck size={18} />} />
            </div>

            <Panel title="Public Data Health" icon={<AlertTriangle size={18} />}>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={[
                      { name: "Sidewalk", value: 82 },
                      { name: "Sharps", value: 70 },
                      { name: "Leaks", value: 55 },
                      { name: "Pavement", value: 88 },
                      { name: "Routes", value: 76 },
                      { name: "Lights", value: 91 }
                    ]}
                    margin={{ top: 8, right: 8, bottom: 0, left: -24 }}
                  >
                    <XAxis dataKey="name" tick={{ fill: "#9fb4bd", fontSize: 10 }} tickLine={false} />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ background: "#0a1620", border: "1px solid rgba(255,255,255,.14)" }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#58c4c7" fill="#58c4c7" fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Panel>

            <Panel title="Privacy Stance" icon={<EyeOff size={18} />}>
              <ul className="space-y-2 text-sm text-fog">
                <li>Code cases are aggregated only.</li>
                <li>Sensitive future CRSP categories should be generalized or aggregated.</li>
                <li>No requester names, contact details, private notes, APNs, or owner data.</li>
              </ul>
            </Panel>

            <Panel title="Transparency" icon={<Eye size={18} />}>
              <p className="text-sm text-fog">
                Every layer declares source URL, source type, privacy handling, and whether it is a
                future CRSP placeholder.
              </p>
            </Panel>
          </div>
        </aside>
      </section>
    </main>
  );
}

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.045] p-4 shadow-civic">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-reef">
        <span className="text-civic">{icon}</span>
        {title}
      </div>
      {children}
    </section>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-3">
      <div className="mb-2 text-civic">{icon}</div>
      <div className="text-2xl font-semibold text-reef">{value}</div>
      <div className="text-xs text-fog">{label}</div>
    </div>
  );
}
