import React from "react";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

const SectionTitle: React.FC<SectionTitleProps> = ({
  eyebrow,
  title,
  description,
  align = "left",
}) => {
  const textAlign: React.CSSProperties["textAlign"] = align;

  return (
    <section style={{ textAlign, padding: "0 1rem" }}>
      {eyebrow && (
        <p
          style={{
            margin: 0,
            color: "#c25a00",
            fontSize: "0.875rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        style={{
          margin: "0.5rem 0 0",
          fontSize: "clamp(1.75rem, 2.5vw, 3rem)",
          lineHeight: 1.05,
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            margin: "0.75rem 0 0",
            maxWidth: "40rem",
            color: "#9e9a8f",
            lineHeight: 1.6,
          }}
        >
          {description}
        </p>
      )}
    </section>
  );
};

export default SectionTitle;
