const letters = [
  { character: "N", className: "nexus-letter-n" },
  { character: "E", className: "nexus-letter-e" },
  { character: "X", className: "nexus-letter-x" },
  { character: "U", className: "nexus-letter-u" },
  { character: "S", className: "nexus-letter-s" },
];

export default function NexusAntigravityTitle({ gathered }) {
  return (
    <span
      className={`nexus-antigravity-title${gathered ? " is-gathered" : ""}`}
      role="img"
      aria-label="NEXUS"
    >
      {letters.map(({ character, className }, index) => (
        <span
          className={`nexus-antigravity-letter ${className}`}
          key={character}
          aria-hidden="true"
          style={{ "--letter-index": index }}
        >
          <span className="nexus-antigravity-drift">{character}</span>
        </span>
      ))}
    </span>
  );
}
