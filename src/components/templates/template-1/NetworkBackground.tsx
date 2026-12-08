const nodes = [
  { x: 8, y: 15 }, { x: 22, y: 40 }, { x: 12, y: 68 },
  { x: 85, y: 12 }, { x: 92, y: 45 }, { x: 78, y: 72 },
  { x: 45, y: 8 }, { x: 55, y: 90 }, { x: 35, y: 85 },
];

const edges: [number, number][] = [
  [0, 1], [1, 2], [3, 4], [4, 5], [0, 6], [3, 6], [2, 8], [5, 7],
];

export default function NetworkBackground() {
  return (
    <svg
      className="tech-network h-full w-full opacity-[0.07]"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="var(--accent)"
          strokeWidth="0.15"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="0.6" fill="var(--accent-secondary)" />
      ))}
    </svg>
  );
}
