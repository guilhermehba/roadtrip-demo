import type { JourneyCity } from "@/types/journey";
import CityStep from "@/components/ui/CityStep";

interface JourneyTimelineProps {
  cities: JourneyCity[];
}

export default function JourneyTimeline({ cities }: JourneyTimelineProps) {
  return (
    <div className="w-full">
      {/* Desktop: timeline horizontal */}
      <div className="hidden md:block">
        <div className="flex items-stretch gap-4 pb-8">
          {cities.map((city, index) => (
            <div
              key={`${city.name}-${index}`}
              className="flex flex-1 items-center gap-4"
            >
              <CityStep city={city} index={index} />

              {index < cities.length - 1 && (
                <div className="hidden h-1 flex-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-300 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: timeline vertical */}
      <div className="md:hidden">
        <div className="relative space-y-6">
          <div className="absolute bottom-0 left-6 top-0 w-1 rounded-full bg-gradient-to-b from-orange-500 to-amber-300" />

          {cities.map((city, index) => (
            <div
              key={`${city.name}-${index}`}
              className="relative flex gap-6 pl-4"
            >
              <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-600 text-sm font-bold text-white shadow-md">
                {index + 1}
              </div>

              <div className="flex-1">
                <CityStep city={city} index={index} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}