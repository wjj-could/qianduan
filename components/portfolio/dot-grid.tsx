'use client';

interface DotGridProps {
  columns?: number;
  rows?: number;
  dotSize?: number;
  dotSpacing?: number;
  dotColor?: string;
}

export default function DotGrid({
  columns = 20,
  rows = 20,
  dotSize = 2,
  dotSpacing = 20,
  dotColor = '#e0e0e0',
}: DotGridProps) {
  return (
    <svg
      width={columns * dotSpacing}
      height={rows * dotSpacing}
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      {Array.from({ length: rows }).map((_, y) =>
        Array.from({ length: columns }).map((_, x) => (
          <circle
            key={`${x}-${y}`}
            cx={x * dotSpacing}
            cy={y * dotSpacing}
            r={dotSize}
            fill={dotColor}
          />
        ))
      )}
    </svg>
  );
}
