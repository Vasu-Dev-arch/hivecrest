"use client";

import { useState } from "react";
import Image from "next/image";
import ModuleMap from "@/components/ModuleMap";

export default function PlatformVisual({ platform }) {
  const [activeModule, setActiveModule] = useState(0);
  const { visual, slug, name, modules } = platform;

  if (visual?.type === "image") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-line bg-obsidian lg:aspect-auto lg:h-full">
        <Image
          src={visual.src}
          alt={visual.alt || name}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-contain p-3"
        />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col overflow-clip rounded-[12px] bg-obsidian lg:h-full">
      <div className="min-h-0 flex-1 overflow-y-auto p-5 md:p-6">
        <ModuleMap
          slug={slug}
          modules={modules}
          active={activeModule}
          onSelect={setActiveModule}
        />
      </div>

      <div className="grid shrink-0 border-t border-white/10 bg-raised px-5 py-4 md:px-6">
        {modules.map((m, i) => (
          <p
            key={m.title}
            aria-hidden={activeModule !== i}
            className={`[grid-area:1/1] text-sm leading-6 text-white/80 ${
              activeModule === i ? "" : "invisible"
            }`}
          >
            <span className="mr-2 font-medium text-gold-bright">
              {m.title}.
            </span>
            {m.description}
          </p>
        ))}
      </div>
    </div>
  );
}
