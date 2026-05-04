import type { JourneyMilestone } from "@/types/journey";
import { Flag, MapPin, Star, Tent, Mountain, Camera } from "lucide-react";

interface MilestoneCardProps {
  milestone: JourneyMilestone;
}

const iconMap = {
  flag: Flag,
  tent: Tent,
  map: MapPin,
  mappin: MapPin,
  star: Star,
  mountain: Mountain,
  camera: Camera,
};

export default function MilestoneCard({ milestone }: MilestoneCardProps) {
  const key = milestone.icon?.toLowerCase() as keyof typeof iconMap | undefined;
  const Icon = key ? iconMap[key] ?? Star : Star;

  return (
    <article className="group h-full rounded-3xl border border-white/10 bg-slate-950/70 p-5 transition hover:-translate-y-1 hover:border-amber-400/40 hover:bg-slate-900/90">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-300 transition group-hover:bg-orange-500/25">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-lg font-semibold leading-snug text-white">
        {milestone.title}
      </h3>

      {milestone.description && (
        <p className="mt-3 text-sm leading-6 text-slate-400">
          {milestone.description}
        </p>
      )}
    </article>
  );
}