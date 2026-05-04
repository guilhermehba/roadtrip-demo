import { Heart, Globe, Coffee } from "lucide-react";
import { journeyConfig } from "@/data/journey";

export default function SupportSection() {
  return (
    <section className="bg-gradient-to-b from-slate-950 via-amber-950/20 to-slate-900 text-slate-100 py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl border border-amber-800/25 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/20 px-4 py-2 text-sm text-amber-100">
              <Heart className="h-5 w-5 text-amber-300" />
              Apoie essa jornada
            </div>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Apoie essa jornada
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Cada apoio ajuda a manter a viagem em movimento, preservar registros e compartilhar histórias reais de estrada.
                Sua contribuição torna possível seguir encontrando lugares, descobrindo pessoas e criando memórias.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={journeyConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-500"
              >
                <Globe className="mr-2 h-5 w-5" />
                Acompanhe no Instagram
              </a>
              <span className="inline-flex items-center rounded-full bg-slate-900/80 px-6 py-3 text-sm text-slate-200">
                <Coffee className="mr-2 h-5 w-5 text-amber-300" />
                Gratidão por cada gesto de apoio
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-700/30 bg-slate-900/95 p-8 shadow-xl shadow-amber-950/20">
            <div className="flex items-center gap-3 text-amber-200">
              <Heart className="h-6 w-6" />
              <p className="text-sm uppercase tracking-[0.18em] text-amber-300">Contribuição direta</p>
            </div>
            <div className="mt-6 space-y-4">
              <p className="text-lg font-semibold text-white">Apoie com PIX</p>
              <p className="text-sm leading-6 text-slate-300">
                Se quiser ajudar mais de perto, você pode usar o PIX para enviar um apoio direto. Cada valor faz a viagem seguir e as histórias chegarem até você.
              </p>
              {journeyConfig.supportPix ? (
                <div className="rounded-2xl border border-amber-800/40 bg-slate-950/90 px-5 py-4 text-sm text-amber-100">
                  <p className="font-medium text-amber-200">PIX</p>
                  <p className="mt-2 break-all text-base font-semibold text-white">{journeyConfig.supportPix}</p>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-800/60 bg-slate-900/80 px-5 py-4 text-sm text-slate-400">
                  <p className="font-medium text-slate-300">PIX indisponível</p>
                  <p className="mt-2 text-sm">Confira outras formas de acompanhar e apoiar a jornada.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
