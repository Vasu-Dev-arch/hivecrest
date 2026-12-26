"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";

const CENTER = 250;
const R = 202;
const S0 = 16.5;
const DX = 34;
const DY = 29.5;
const A = 8;
const LAMBDA = 210;
const HALF_ROWS = 6;
const HOVER_RADIUS = 110;
const EASE = [0.22, 1, 0.36, 1];

// Pointy-top unit hexagon centered at (0, 0) at centre cell radius S0
const HEX_POINTS = Array.from({ length: 6 }, (_, k) => {
  const angle = (Math.PI / 3) * k - Math.PI / 2;
  return `${(S0 * Math.cos(angle)).toFixed(2)},${(S0 * Math.sin(angle)).toFixed(
    2
  )}`;
}).join(" ");

// 13 horizontal strata: crown highlight gold (0) -> solid obsidian base (12)
const ROW_COLORS = [
  "#F0D68A", // 0 - crown highlight
  "#EBD083", // 1
  "#E2B959", // 2 - gold-bright
  "#D4A43C", // 3
  "#C28F28", // 4
  "#A8761A", // 5 - brand gold
  "#8A6012", // 6 - gold-text
  "#6B4A12", // 7 - deep bronze
  "#4A3512", // 8
  "#332715", // 9
  "#231D15", // 10
  "#191612", // 11 - warm raised charcoal
  "#12110F", // 12 - solid obsidian base
];

// Parametric honeycomb sphere with tight wave-offset rows & edge scaling:
//   offset = A * sin(2π * x / λ)
//   size   = s0 * (0.55 + 0.45 * √(1 − (d / R)²))
const SPHERE_ROWS = Array.from({ length: HALF_ROWS * 2 + 1 }, (_, rowIndex) => {
  const row = rowIndex - HALF_ROWS;
  const y0 = CENTER + row * DY;
  const cells = [];

  for (let col = -7; col <= 7; col += 1) {
    const x = CENTER + col * DX + (Math.abs(row) % 2 === 1 ? DX / 2 : 0);
    const offset = A * Math.sin((2 * Math.PI * (x - CENTER)) / LAMBDA);
    const y = y0 + offset;
    const d = Math.hypot(x - CENTER, y - CENTER);

    if (d <= R) {
      const size = S0 * (0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - (d / R) ** 2)));
      const baseScale = Number((size / S0).toFixed(3));
      cells.push({
        id: `${row}-${col}`,
        rowIndex,
        x: Number(x.toFixed(2)),
        y: Number(y.toFixed(2)),
        baseScale,
        fill: ROW_COLORS[rowIndex],
      });
    }
  }

  return { rowIndex, cells };
});

function SphereRow({
  rowIndex,
  cells,
  scrollYProgress,
  pointer,
  prefersReduced,
  isHovering,
  hasEntered,
}) {
  const scrollOffsetY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, (rowIndex - HALF_ROWS) * 5]
  );
  const fromBottom = HALF_ROWS * 2 - rowIndex;
  const startX = rowIndex % 2 === 0 ? -26 : 26;

  return (
    <motion.g style={prefersReduced ? undefined : { y: scrollOffsetY }}>
      <motion.g
        initial={prefersReduced ? false : { x: startX, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.58, delay: 0.12 + fromBottom * 0.045, ease: EASE }
        }
      >
        <motion.g
          stroke="#F2D680"
          strokeWidth={1.15}
          strokeLinejoin="round"
          initial={prefersReduced ? false : { y: 0, strokeOpacity: 0 }}
          animate={
            prefersReduced || isHovering
              ? { y: 0, strokeOpacity: 0 }
              : {
                  y: [0, -3.5, 0],
                  strokeOpacity: [0, 0.55, 0],
                }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : isHovering
              ? { duration: 0.28, ease: EASE }
              : {
                  duration: 0.95,
                  delay: (hasEntered ? 0.35 : 1.45) + fromBottom * 0.08,
                  repeat: Infinity,
                  repeatDelay: 3.6,
                  ease: "easeInOut",
                }
          }
        >
          {cells.map((cell) => {
            let liftY = 0;
            let scale = cell.baseScale;
            let activeFill = cell.fill;

            if (!prefersReduced && pointer) {
              const dist = Math.hypot(cell.x - pointer.x, cell.y - pointer.y);
              if (dist < HOVER_RADIUS) {
                const influence = 1 - dist / HOVER_RADIUS;
                liftY = -(influence * 5.5);
                scale = cell.baseScale * (1 + influence * 0.08);
                if (influence > 0.45) {
                  activeFill = cell.rowIndex <= 5 ? "#F2D680" : "#E2B959";
                }
              }
            }

            return (
              <polygon
                key={cell.id}
                points={HEX_POINTS}
                fill={activeFill}
                transform={`translate(${cell.x} ${(cell.y + liftY).toFixed(
                  2
                )}) scale(${scale.toFixed(3)})`}
                style={
                  prefersReduced
                    ? undefined
                    : {
                        transition:
                          "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), fill 220ms ease",
                      }
                }
              />
            );
          })}
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

export default function HiveSphere({ scrollYProgress }) {
  const svgRef = useRef(null);
  const touchTimerRef = useRef(null);
  const [pointer, setPointer] = useState(null);
  const [hasEntered, setHasEntered] = useState(false);
  const prefersReduced = useReducedMotion();
  const isHovering = pointer !== null;

  useEffect(() => {
    if (prefersReduced) return undefined;
    const timer = setTimeout(() => {
      setHasEntered(true);
    }, 1400);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  useEffect(() => {
    return () => {
      if (touchTimerRef.current) {
        clearTimeout(touchTimerRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event) => {
    if (prefersReduced || event.pointerType === "touch" || !svgRef.current) {
      return;
    }
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = ((event.clientX - rect.left) / rect.width) * 500;
    const y = ((event.clientY - rect.top) / rect.height) * 500;
    setPointer({ x, y });
  };

  const handlePointerDown = (event) => {
    if (prefersReduced || event.pointerType !== "touch" || !svgRef.current) {
      return;
    }
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = ((event.clientX - rect.left) / rect.width) * 500;
    const y = ((event.clientY - rect.top) / rect.height) * 500;
    setPointer({ x, y });

    if (touchTimerRef.current) {
      clearTimeout(touchTimerRef.current);
    }
    touchTimerRef.current = setTimeout(() => {
      setPointer(null);
      touchTimerRef.current = null;
    }, 650);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === "touch") return;
    setPointer(null);
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 500 500"
      aria-hidden="true"
      focusable="false"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      className="block h-auto w-full select-none touch-manipulation"
    >
      <motion.g
        initial={false}
        animate={prefersReduced || isHovering ? { y: 0 } : { y: [0, -4, 0] }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : isHovering
            ? { duration: 0.35, ease: EASE }
            : {
                duration: 6,
                delay: hasEntered ? 0.2 : 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {SPHERE_ROWS.map(({ rowIndex, cells }) => (
          <SphereRow
            key={rowIndex}
            rowIndex={rowIndex}
            cells={cells}
            scrollYProgress={scrollYProgress}
            pointer={pointer}
            prefersReduced={Boolean(prefersReduced)}
            isHovering={isHovering}
            hasEntered={hasEntered}
          />
        ))}
      </motion.g>
    </svg>
  );
}
