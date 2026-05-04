import type { JourneyState } from "@/types/journey";
import JourneyTimeline from "@/components/sections/JourneyTimeline";
import Milestones from "@/components/sections/Milestones";

type StateJourneyPanelProps = {
  state: JourneyState;
};

export default function StateJourneyPanel({ state }: StateJourneyPanelProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-black/30">
        <div className="border-b border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <span className="inline-flex rounded-full bg-orange-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-orange-300">
            {state.uf}
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            {state.stateName}
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
            {state.summary}
          </p>
        </div>

        <div className="grid gap-8 p-6 sm:p-8">
          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h3 className="mb-6 text-xl font-semibold text-amber-200">
              Fluxo das cidades visitadas
            </h3>

            <JourneyTimeline cities={state.cities} />
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h3 className="mb-6 text-xl font-semibold text-amber-200">
              Marcos importantes
            </h3>

            <Milestones milestones={state.milestones} />
          </section>
        </div>
      </div>
    </section>
  );
}