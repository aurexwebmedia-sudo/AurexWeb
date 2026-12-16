import type { ReactNode } from "react";

import { cn } from "~/lib/utils";

export type HoverFeature = {
  title: string;
  description: string;
  icon?: ReactNode;
  /** Optional step label, e.g. "02" */
  number?: string;
};

type FeatureSectionWithHoverEffectsProps = {
  features: HoverFeature[];
  className?: string;
  /** Large-screen column count. Defaults to 4 (demo layout). Use 2 for bento side grids. */
  columns?: 2 | 3 | 4 | 5;
};

/**
 * Hover-grid feature section (Aceternity-style), adapted for Aurex navy / cream / bronze.
 * Pass branded copy and icons from the parent — do not hardcode product demo content here.
 */
export function FeatureSectionWithHoverEffects({
  features,
  className,
  columns = 4,
}: FeatureSectionWithHoverEffectsProps) {
  const colClass =
    columns === 2
      ? "md:grid-cols-2 lg:grid-cols-2"
      : columns === 5
        ? "md:grid-cols-2 lg:grid-cols-5"
        : columns === 3
          ? "md:grid-cols-2 lg:grid-cols-3"
          : "md:grid-cols-2 lg:grid-cols-4";

  return (
    <div
      className={cn("relative z-10 mx-auto grid grid-cols-1", colClass, className)}
    >
      {features.map((feature, index) => (
        <Feature
          key={feature.title}
          {...feature}
          index={index}
          columns={columns}
          total={features.length}
        />
      ))}
    </div>
  );
}

function Feature({
  title,
  description,
  icon,
  number,
  index,
  columns,
  total,
}: HoverFeature & {
  index: number;
  columns: 2 | 3 | 4 | 5;
  total: number;
}) {
  const isTopRow = index < columns;
  const isLeftEdge = index % columns === 0;
  const lastRowStart = Math.floor((total - 1) / columns) * columns;
  const isLastRow = index >= lastRowStart;
  const mdCols = columns === 2 ? 2 : 2;
  const isMdLeft = index % mdCols === 0;
  const mdLastRowStart = Math.floor((total - 1) / mdCols) * mdCols;
  const isMdLastRow = index >= mdLastRowStart;

  return (
    <div
      className={cn(
        "group/feature relative flex h-full flex-col justify-center border-border/70 px-6 py-7 md:px-7 md:py-8 lg:px-8 lg:py-9",
        // Mobile stack
        index < total - 1 && "border-b",
        // Tablet / 2-col grids
        "md:border-b-0 md:border-r",
        isMdLeft && "md:border-l",
        !isMdLastRow && "md:border-b",
        // Desktop N-col (when wider than 2)
        columns > 2 && "lg:border-l-0 lg:border-r lg:border-b-0",
        columns > 2 && isLeftEdge && "lg:border-l",
        columns > 2 && !isLastRow && "lg:border-b",
      )}
    >
      {isTopRow ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-gold/10 to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100"
        />
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-b from-gold/10 to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100"
        />
      )}

      <div className="relative z-10 flex flex-col gap-3.5 md:gap-4">
        {icon || number ? (
          <div className="flex items-center gap-3.5 text-gold">
            {icon}
            {number ? (
              <p className="font-sans text-[0.68rem] font-medium leading-none tracking-[0.32em] text-gold uppercase">
                {number}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="relative pl-4 md:pl-5">
          <div className="absolute top-1 left-0 h-[1.15em] w-0.5 origin-center rounded-full bg-gold/40 transition-all duration-200 group-hover/feature:h-[1.45em] group-hover/feature:bg-gold" />
          <h3 className="font-display text-base font-normal leading-[1.3] tracking-[0.08em] text-foreground uppercase transition duration-200 group-hover/feature:translate-x-1 md:text-[1.05rem] md:leading-[1.25]">
            {title}
          </h3>
        </div>

        <p className="max-w-[22rem] font-sans text-[0.8125rem] leading-[1.65] tracking-[0.01em] text-foreground/65 md:text-sm md:leading-[1.6]">
          {description}
        </p>
      </div>
    </div>
  );
}
