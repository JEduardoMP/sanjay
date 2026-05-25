import { FC } from 'react';

interface MiniChartProps {
  data: { label: string; value: number; secondary?: number }[];
  type: 'bar' | 'line' | 'area';
  height?: number;
}

export const MiniChart: FC<MiniChartProps> = ({
  data,
  type,
  height = 120,
}) => {
  const width = 380;
  const padding = { top: 10, right: 10, bottom: 28, left: 30 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const maxVal = Math.max(
    ...data.map((d) => Math.max(d.value, d.secondary ?? 0)),
  );
  const scaleY = (v: number) => innerH - (v / maxVal) * innerH;
  const barW = innerW / data.length - 6;
  const stepX = innerW / (data.length - 1);

  if (type === 'bar') {
    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        <g transform={`translate(${padding.left},${padding.top})`}>
          {data.map((d, i) => {
            const x = (i / data.length) * innerW + 3;
            return (
              <g key={d.label}>
                <rect
                  x={x}
                  y={scaleY(d.value)}
                  width={barW * 0.55}
                  height={innerH - scaleY(d.value)}
                  rx={3}
                  fill="#6366f1"
                  opacity={0.85}
                />
                {d.secondary !== undefined && (
                  <rect
                    x={x + barW * 0.57}
                    y={scaleY(d.secondary)}
                    width={barW * 0.4}
                    height={innerH - scaleY(d.secondary)}
                    rx={3}
                    fill="#a5b4fc"
                    opacity={0.7}
                  />
                )}
                <text
                  x={x + barW * 0.4}
                  y={innerH + 16}
                  textAnchor="middle"
                  fontSize={9}
                  fill="#94a3b8"
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    );
  }

  const points = data.map((d, i) => ({ x: i * stepX, y: scaleY(d.value) }));
  const pointsStr = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M0,${innerH} ${pointsStr} ${points[points.length - 1].x},${innerH} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
      <g transform={`translate(${padding.left},${padding.top})`}>
        {type === 'area' && <path d={areaPath} fill="url(#areaGrad)" />}
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <polyline
          points={pointsStr}
          fill="none"
          stroke="#6366f1"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {data[0].secondary !== undefined && (
          <polyline
            points={data
              .map((d, i) => `${i * stepX},${scaleY(d.secondary!)}`)
              .join(' ')}
            fill="none"
            stroke="#a5b4fc"
            strokeWidth={1.5}
            strokeDasharray="4 2"
            strokeLinejoin="round"
          />
        )}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={3}
            fill="white"
            stroke="#6366f1"
            strokeWidth={1.5}
          />
        ))}
        {data.map((d, i) => (
          <text
            key={d.label}
            x={i * stepX}
            y={innerH + 16}
            textAnchor="middle"
            fontSize={9}
            fill="#94a3b8"
          >
            {d.label}
          </text>
        ))}
      </g>
    </svg>
  );
};
