"use client";

import type { JourneyState } from "@/types/journey";

interface InteractiveBrazilMapProps {
  states: JourneyState[];
  selectedUf: string;
  onSelectState: (uf: string) => void;
}

export default function InteractiveBrazilMap({
  states,
  selectedUf,
  onSelectState,
}: InteractiveBrazilMapProps) {
  return (
    <section id="map" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
          Mapa da jornada
        </p>

        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Estados visitados
        </h2>

        <p className="mt-3 text-slate-300">
          Clique em um estado para ver as cidades, histórias e marcos dessa etapa.
        </p>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20 backdrop-blur sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {states.map((state) => {
            const isSelected = selectedUf === state.uf;

            return (
              <button
                key={state.uf}
                type="button"
                onClick={() => onSelectState(state.uf)}
                className={`rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? "border-orange-400 bg-orange-500 text-white shadow-lg shadow-orange-900/30"
                    : "border-white/10 bg-slate-950/70 text-slate-200 hover:border-amber-300/60 hover:bg-slate-900"
                }`}
              >
                <span className="text-lg font-bold">{state.uf}</span>
                <span className="mt-1 block text-sm opacity-80">
                  {state.stateName}
                </span>
                <span className="mt-3 block text-xs opacity-70">
                  {state.cities.length} cidades
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}