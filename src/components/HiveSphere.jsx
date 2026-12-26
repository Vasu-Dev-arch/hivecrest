"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";

const CENTER = 250;
const SPHERE_R = 212;
const KEEP_R = 198;
const HEX_R = 17.5;
const DX = 40.5;
const DY = 35.5;
const MID = 5;
const HOVER_RADIUS = 115;
const EASE = [0.22, 1, 0.36, 1];

// Pointy-top unit hexagon centered at (0, 0)
const HEX_POINTS = Array.from({ length: 6 }, (_, k) => {
  const angle = (Math.PI / 3) * k - Math.PI / 2;
  return `${(HEX_R * Math.cos(angle)).toFixed(2)},${(
    HEX_R * Math.sin(angle)
  ).toFixed(2)}`;
}).join(" ");

// 11 horizontal strata: crown gold (0) -> solid obsidian base (10)
const ROW_COLORS = [
  "#EBD083", // 0 - crown highlight gold
  "#E2B959", // 1 - gold-bright
  "#D4A43C", // 2
  "#C28F28", // 3
  "#A8761A", // 4 - brand gold
  "#8A6012", // 5 - burnished gold-text
  "#6B4A12", // 6 - deep bronze
  "#4A3512", // 7
  "#2F2516", // 8
  "#1D1A15", // 9 - warm raised charcoal
  "#12110F", // 10 - solid obsidian base
];

// Parametric honeycomb sphere grouped by row (computed once at module load)
const SPHERE_ROWS = Array.from({ length: 11 }, (_, row) => {
  const y0 = CENTER + (row - MID) * DY;
  const cells = [];

  for (let col = -6; col <= 6; col += 1) {
    const x = CENTER + col * DX + (row % 2 === 1 ? DX / 2 : 0);
    const waveY = Math.sin((x - CENTER) / 72) * 5.5;
    const y = y0 + waveY;
    const dist = Math.hypot(x - CENTER, y - CENTER);

    if (dist <= KEEP_R) {
      const baseScale = Number(
        (0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - (dist / SPHERE_R) ** 2))).toFixed(
          3
        )
      );
      cells.push({
        id: `${row}-${col}`,
        row,
        x: Number(x.toFixed(2)),
        y: Number(y.toFixed(2)),
        baseScale,
        fill: ROW_COLORS[row],
      });
    }
  }

  return { rowIndex: row, cells };
});

function SphereRow({ rowIndex, cells, scrollYProgress, pointer, prefersReduced }) {
  const scrollOffsetY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, (rowIndex - MID) * 5.5]
  );
  const fromBottom = 10 - rowIndex;
  const startX = rowIndex % 2 === 0 ? -28 : 28;

  return (
    <motion.g style={prefersReduced ? undefined : { y: scrollOffsetY }}>
      <motion.g
        initial={prefersReduced ? false : { x: startX, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.62, delay: 0.14 + fromBottom * 0.055, ease: EASE }
        }
      >
        {cells.map((cell) => {
          let liftY = 0;
          let scale = cell.baseScale;
          let activeFill = cell.fill;

          if (!prefersReduced && pointer) {
            const d = Math.hypot(cell.x - pointer.x, cell.y - pointer.y);
            if (d < HOVER_RADIUS) {
              const influence = 1 - d / HOVER_RADIUS;
              liftY = -(influence * 6.5);
              scale = cell.baseScale * (1 + influence * 0.09);
              if (influence > 0.45) {
                activeFill = cell.row <= 4 ? "#F2D680" : "#E2B959";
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
  );
}

export default function HiveSphere({ scrollYProgress }) {
  const svgRef = useRef(null);
  const [pointer, setPointer] = useState(null);
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (event) => {
    if (prefersReduced || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = ((event.clientX - rect.left) / rect.width) * 500;
    const y = ((event.clientY - rect.top) / rect.height) * 500;
    setPointer({ x, y });
  };

  const handlePointerLeave = () => {
    setPointer(null);
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 500 500"
      aria-hidden="true"
      focusable="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="block h-auto w-full select-none"
    >
      {SPHERE_ROWS.map(({ rowIndex, cells }) => (
        <SphereRow
          key={rowIndex}
          rowIndex={rowIndex}
          cells={cells}
          scrollYProgress={scrollYProgress}
          pointer={pointer}
          prefersReduced={Boolean(prefersReduced)}
        />
      ))}
    </svg>
  );
}
