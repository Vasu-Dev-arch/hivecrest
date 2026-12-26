"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function Chapter({ index, onActive, children }) {
  const ref = useRef(null);
  const inMiddle = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (inMiddle) onActive(index);
  }, [inMiddle, index, onActive]);

  return (
    <div
      ref={ref}
      className="flex flex-col justify-center py-10 lg:min-h-[calc(100svh-6rem)]"
    >
      {children}
    </div>
  );
}

export default function StickyShowcase({ chapters, visuals }) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
      <div className="lg:col-span-5">
        {chapters.map((chapter, i) => (
          <Chapter index={i} key={i} onActive={setActive}>
            <div className="mb-6 lg:hidden">{visuals[i]}</div>
            {chapter}
          </Chapter>
        ))}
      </div>

      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-24 grid h-[min(560px,calc(100svh-10rem))] grid-rows-1">
          {visuals.map((visual, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              inert={i !== active}
              className={`min-h-0 transition-opacity duration-500 [grid-area:1/1] motion-reduce:transition-none ${
                i === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {visual}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
