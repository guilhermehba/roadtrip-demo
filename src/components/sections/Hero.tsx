import { Compass, MapPin, Sparkles, ArrowRight } from "lucide-react";
import { journeyConfig, journeyStates } from "@/data/journey";

export default function Hero() {
  const totalCities = journeyStates.reduce(
    (total, state) => total + state.cities.length,
    0
  );

  const totalMilestones = journeyStates.reduce(
    (total, state) => total + state.milestones.length,
    0
  );

  const stats = [
    {
      label: "Estados registrados",
      value: `${journeyStates.length}`,
      icon: MapPin,
    },
    {
      label: "Cidades na rota",
      value: `${totalCities}`,
      icon: Compass,
    },
    {
      label: "Marcos da jornada",
      value: `${totalMilestones}+`,
      icon: Sparkles,
    },
  ];

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-slate-950 text-slate-50"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.12),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex w-fit items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
              Roadtrip pelo Brasil
            </span>

            <div className="space-y-6">
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                {journeyConfig.headline}
              </h1>

              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                {journeyConfig.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#map"
                className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Ver mapa da jornada
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>

              <a
                href={journeyConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-amber-400/70 hover:text-amber-200"
              >
                Acompanhar no Instagram
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-200">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="text-2xl font-semibold text-white">
                      {item.value}
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="absolute -right-12 top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />

            <div className="relative space-y-5">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-amber-200">
                  Diário de viagem
                </p>

                <h2 className="mt-3 text-2xl font-semibold text-white">
                  Registros reais da estrada
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Cada estado visitado guarda uma sequência de cidades,
                  histórias, perrengues, encontros e marcos importantes.
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm text-slate-400">Cidade atual</p>
                  <p className="mt-1 font-semibold text-white">
                    {journeyStates[0]?.cities[0]?.name ?? "Em definição"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm text-slate-400">Próximo marco</p>
                  <p className="mt-1 font-semibold text-white">
                    Registrar a próxima cidade da rota
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
                  <p className="text-sm font-semibold text-amber-100">
                    O mapa da jornada cresce junto com a aventura.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}