const glyphs = ["</>", "{ }", "01", "npm", "if()", "==", "#!", "git"];

export default function TechGlyphs() {
  return (
    <div className="tech-glyphs" aria-hidden="true">
      {glyphs.map((g, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 13 + 5) % 95}%`,
            animationDelay: `${i * 2.3}s`,
            animationDuration: `${16 + i}s`,
            bottom: "-40px",
          }}
        >
          {g}
        </span>
      ))}
    </div>
  );
}
