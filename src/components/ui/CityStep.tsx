import type { JourneyCity } from "@/types/journey";

interface CityStepProps {
  city: JourneyCity;
  index: number;
}

const CityStep = ({ city, index }: CityStepProps) => {
  return (
    <article
      style={{
        backgroundColor: "#111827",
        border: "1px solid rgba(226, 120, 38, 0.18)",
        borderRadius: 18,
        color: "#f8fafc",
        padding: 20,
        width: "100%",
        maxWidth: 480,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 12,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 34,
            minHeight: 34,
            borderRadius: 999,
            backgroundColor: "rgba(226, 120, 38, 0.16)",
            color: "#f59e0b",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {index + 1}
        </span>

        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#fbbf24" }}>
          {city.name}
        </h3>
      </div>

      {city.date ? (
        <p style={{ margin: 0, marginBottom: 10, color: "#cbd5e1", fontSize: 14 }}>
          {city.date}
        </p>
      ) : null}

      <p style={{ margin: 0, lineHeight: 1.6, color: "#e2e8f0", fontSize: 15 }}>
        {city.description}
      </p>
    </article>
  );
};

export default CityStep;
