"use client";

import { useState } from "react";
import ModuleMap from "@/components/ModuleMap";

export default function ProductModuleJump({ slug, modules }) {
  const [active, setActive] = useState(0);

  const handleSelect = (index) => {
    setActive(index);
    if (typeof window !== "undefined" && window.event?.type !== "click") {
      return;
    }
    const target = document.getElementById(`module-${index + 1}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="overflow-clip rounded-[12px] bg-obsidian p-4 sm:p-5 md:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 text-xs">
        <span className="font-mono text-gold-bright">
          {modules.length} modules
        </span>
        <span className="text-white/55">
          Select a module to jump to its details
        </span>
      </div>

      <ModuleMap
        slug={slug}
        modules={modules}
        active={active}
        onSelect={handleSelect}
      />
    </div>
  );
}
