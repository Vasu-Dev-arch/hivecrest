"use client";

import { useEffect, useRef, useState } from "react";
import { companyInfo, founderMessage } from "@/data/siteContent";

function getInitials(fullName) {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function FounderSection() {
  const [portraitStatus, setPortraitStatus] = useState(
    founderMessage.portraitUrl ? "loading" : "error"
  );
  const imgRef = useRef(null);

  useEffect(() => {
    if (
      founderMessage.portraitUrl &&
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setPortraitStatus("loaded");
    }
  }, []);

  const initials = getInitials(founderMessage.name);

  return (
    <section
      id="founder"
      className="bg-canvas border-t border-line py-20 lg:py-28 scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1216px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
        {/* Left: Dedicated Portrait Slot */}
        <div className="lg:col-span-4">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-line bg-stone relative">
            {/* To use a local founder portrait later, place the image at public/founder.jpg and update founderMessage.portraitUrl in src/data/siteContent.js */}
            {founderMessage.portraitUrl && (
              <img
                ref={imgRef}
                src={founderMessage.portraitUrl}
                alt={founderMessage.name}
                onLoad={() => setPortraitStatus("loaded")}
                onError={() => setPortraitStatus("error")}
                className={
                  portraitStatus === "loaded"
                    ? "w-full h-full object-cover object-top"
                    : "hidden"
                }
              />
            )}

            {portraitStatus !== "loaded" && (
              <div className="flex h-full w-full flex-col justify-between p-6 bg-stone">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
                  Founder&apos;s Portrait
                </p>

                <div>
                  <p className="font-display text-2xl font-semibold text-ink">
                    {initials}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {founderMessage.name}
                  </p>
                  <p className="text-xs text-body">{founderMessage.role}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Direct Cardless Editorial Message */}
        <div className="lg:col-start-6 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-text">
            Founder&apos;s Message
          </p>

          <blockquote className="mt-4 font-display text-2xl md:text-3xl font-semibold tracking-[-0.025em] leading-[1.2] text-ink">
            &ldquo;{founderMessage.quote}&rdquo;
          </blockquote>

          <div className="mt-7 space-y-4 text-base leading-7 text-body max-w-[65ch]">
            {founderMessage.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-line">
            <p className="font-display text-base font-semibold text-ink">
              {founderMessage.name}
            </p>
            <p className="text-sm text-gold-text">{founderMessage.role}</p>
            <p className="text-xs text-body mt-0.5">{companyInfo.name}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
