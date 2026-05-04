import type { JourneyMilestone } from "@/types/journey";
import MilestoneCard from "@/components/ui/MilestoneCard";

interface MilestonesProps {
  milestones: JourneyMilestone[];
}

export default function Milestones({ milestones }: MilestonesProps) {
  if (!milestones.length) {
    return (
      <p className="text-sm text-slate-400">
        Nenhum marco registrado para este estado ainda.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {milestones.map((milestone, index) => (
        <MilestoneCard
          key={`${milestone.title}-${index}`}
          milestone={milestone}
        />
      ))}
    </div>
  );
}