import { useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import DottedMap from "dotted-map";

import { cn } from "~/lib/utils";

export type MapPoint = {
  lat: number;
  lng: number;
  label?: string;
  /** Shift label from the default above-pin position (SVG units) */
  labelOffset?: { x?: number; y?: number };
};

export type MapDot = {
  start: MapPoint;
  end: MapPoint;
};

type WorldMapProps = {
  dots?: MapDot[];
  /** Arc / pin color — Aurex bronze by default */
  lineColor?: string;
  showLabels?: boolean;
  labelClassName?: string;
  animationDuration?: number;
  loop?: boolean;
  className?: string;
};

/**
 * Animated dotted world map (Aceternity-style), adapted for React Router + Aurex.
 * No Next.js Image / next-themes — light cream map with navy dots and bronze arcs.
 */
export function WorldMap({
  dots = [],
  lineColor = "#B5935B",
  showLabels = true,
  labelClassName,
  animationDuration = 2,
  loop = true,
  className,
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const reactId = useId();
  const gradientId = `path-gradient-${reactId}`;
  const glowId = `glow-${reactId}`;
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  const map = useMemo(
    () => new DottedMap({ height: 100, grid: "diagonal" }),
    [],
  );

  const svgMap = useMemo(
    () =>
      map.getSVG({
        radius: 0.22,
        color: "#f9f7f240",
        shape: "circle",
        backgroundColor: "#0a0a0a",
      }),
    [map],
  );

  const projectPoint = (lat: number, lng: number) => {
    const x = (lng + 180) * (800 / 360);
    const y = (90 - lat) * (400 / 180);
    return { x, y };
  };

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number },
  ) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 50;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  /** One label per city name — avoids stacked Dubai/Doha-style collisions from multi-arc hubs */
  const uniqueLabels = useMemo(() => {
    const seen = new Set<string>();
    const labels: Array<{
      key: string;
      x: number;
      y: number;
      label: string;
      delay: number;
    }> = [];

    dots.forEach((dot) => {
      for (const point of [dot.start, dot.end]) {
        if (!point.label || seen.has(point.label)) continue;
        seen.add(point.label);
        const projected = projectPoint(point.lat, point.lng);
        labels.push({
          key: point.label,
          x: projected.x + (point.labelOffset?.x ?? 0),
          y: projected.y + (point.labelOffset?.y ?? 0),
          label: point.label,
          delay: 0.35 * labels.length + 0.2,
        });
      }
    });

    return labels;
  }, [dots]);

  const staggerDelay = 0.3;
  const totalAnimationTime = dots.length * staggerDelay + animationDuration;
  const pauseTime = 2;
  const fullCycleDuration = totalAnimationTime + pauseTime;

  return (
    <div
      className={cn(
        "relative aspect-[2/1] w-full overflow-hidden rounded-sm bg-background font-sans md:aspect-[2.5/1] lg:aspect-[2/1]",
        className,
      )}
    >
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="pointer-events-none h-full w-full object-cover select-none [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)]"
        alt=""
        height={495}
        width={1056}
        draggable={false}
        aria-hidden
      />
      <svg
        ref={svgRef}
        viewBox="0 0 800 400"
        className="pointer-events-auto absolute inset-0 h-full w-full select-none"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Coverage routes across the Gulf, Europe and Asia"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="5%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="95%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          <filter id={glowId}>
            <feMorphology operator="dilate" radius="0.5" />
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          const path = createCurvedPath(startPoint, endPoint);

          const startTime = (i * staggerDelay) / fullCycleDuration;
          const endTime =
            (i * staggerDelay + animationDuration) / fullCycleDuration;
          const resetTime = totalAnimationTime / fullCycleDuration;

          return (
            <g key={`path-group-${i}`}>
              <motion.path
                d={path}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={
                  loop
                    ? { pathLength: [0, 0, 1, 1, 0] }
                    : { pathLength: 1 }
                }
                transition={
                  loop
                    ? {
                        duration: fullCycleDuration,
                        times: [0, startTime, endTime, resetTime, 1],
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 0,
                      }
                    : {
                        duration: animationDuration,
                        delay: i * staggerDelay,
                        ease: "easeInOut",
                      }
                }
              />

              {loop ? (
                <motion.circle
                  r="4"
                  fill={lineColor}
                  initial={{ offsetDistance: "0%", opacity: 0 }}
                  animate={{
                    offsetDistance: [null, "0%", "100%", "100%", "100%"],
                    opacity: [0, 0, 1, 0, 0],
                  }}
                  transition={{
                    duration: fullCycleDuration,
                    times: [0, startTime, endTime, resetTime, 1],
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 0,
                  }}
                  style={{
                    offsetPath: `path('${path}')`,
                  }}
                />
              ) : null}
            </g>
          );
        })}

        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);

          return (
            <g key={`points-group-${i}`}>
              <Pin
                point={startPoint}
                lineColor={lineColor}
                glowId={glowId}
                label={dot.start.label}
                pulseBegin="0s"
                onHoverStart={() =>
                  setHoveredLocation(dot.start.label || `Location ${i}`)
                }
                onHoverEnd={() => setHoveredLocation(null)}
              />
              <Pin
                point={endPoint}
                lineColor={lineColor}
                glowId={glowId}
                label={dot.end.label}
                pulseBegin="0.5s"
                onHoverStart={() =>
                  setHoveredLocation(dot.end.label || `Destination ${i}`)
                }
                onHoverEnd={() => setHoveredLocation(null)}
              />
            </g>
          );
        })}

        {showLabels
          ? uniqueLabels.map((item) => (
              <motion.g
                key={`label-${item.key}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: item.delay, duration: 0.5 }}
                className="pointer-events-none"
              >
                <foreignObject
                  x={item.x - 50}
                  y={item.y - 35}
                  width="100"
                  height="30"
                >
                  <div className="flex h-full items-center justify-center">
                    <span
                      className={cn(
                        "rounded-sm border border-gold/35 bg-card/95 px-2 py-0.5 font-sans text-[0.68rem] font-medium tracking-[0.14em] text-stone uppercase shadow-sm",
                        labelClassName,
                      )}
                    >
                      {item.label}
                    </span>
                  </div>
                </foreignObject>
              </motion.g>
            ))
          : null}
      </svg>

      <AnimatePresence>
        {hoveredLocation ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-4 rounded-sm border border-gold/35 bg-card/95 px-3 py-2 font-sans text-sm font-medium text-stone backdrop-blur-sm sm:hidden"
          >
            {hoveredLocation}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Pin({
  point,
  lineColor,
  glowId,
  label,
  pulseBegin,
  onHoverStart,
  onHoverEnd,
}: {
  point: { x: number; y: number };
  lineColor: string;
  glowId: string;
  label?: string;
  pulseBegin: string;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  return (
    <motion.g
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      className="cursor-pointer"
      whileHover={{ scale: 1.2 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      aria-label={label}
    >
      <circle
        cx={point.x}
        cy={point.y}
        r="3"
        fill={lineColor}
        filter={`url(#${glowId})`}
      />
      <circle cx={point.x} cy={point.y} r="3" fill={lineColor} opacity="0.5">
        <animate
          attributeName="r"
          from="3"
          to="12"
          dur="2s"
          begin={pulseBegin}
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          from="0.6"
          to="0"
          dur="2s"
          begin={pulseBegin}
          repeatCount="indefinite"
        />
      </circle>
    </motion.g>
  );
}
