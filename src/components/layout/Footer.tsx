import { journeyConfig } from "@/data/journey";

const Footer = () => {
  const year = new Date().getFullYear();
  const {
    projectName = "Roadtrip Mochileiro",
    travelerName = "Viajante",
    instagram = "https://instagram.com",
  } = journeyConfig as never;

  return (
    <footer
      style={{
        background: "#111",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        color: "#f4e0c9",
        padding: "24px 16px",
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <strong>{projectName}</strong>
        <span>{travelerName}</span>
        <p style={{ margin: 0 }}>Registrando histórias pela estrada.</p>
        <a
          href={instagram}
          target="_blank"
          rel="noreferrer"
          style={{ color: "#f4e0c9", textDecoration: "underline" }}
        >
          Instagram
        </a>
        <small style={{ opacity: 0.8 }}>© {year}</small>
      </div>
    </footer>
  );
};

export default Footer;
