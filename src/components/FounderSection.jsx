"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
  const [imgFailed, setImgFailed] = useState(false);
  const showPortrait = Boolean(founderMessage.portraitUrl) && !imgFailed;
  const initials = getInitials(founderMessage.name);

  return (
    <section
      id="founder"
      className="scroll-mt-16 bg-white border-t border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Portrait & Caption */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-4"
          >
            <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              {showPortrait ? (
                <img
                  src={founderMessage.portraitUrl}
                  alt={founderMessage.name}
                  onError={() => setImgFailed(true)}
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              ) : (
                <div className="aspect-[4/5] bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
                  <div className="bg-white border border-slate-200 rounded-full w-20 h-20 flex items-center justify-center shadow-xs">
                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                      {initials}
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
                    {founderMessage.role}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {companyInfo.shortName}
                  </p>
                </div>
              )}

              <div className="p-5 bg-white border-t border-slate-200">
                <h3 className="text-lg font-bold text-slate-900">
                  {founderMessage.name}
                </h3>
                <p className="text-sm font-medium text-amber-700 mt-0.5">
                  {founderMessage.role}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {companyInfo.name}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Pull-Quote & Message */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
            className="lg:col-span-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
              FOUNDER&apos;S MESSAGE
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-2">
              Leadership &amp; Purpose
            </h2>

            <blockquote className="mt-6 border-l-4 border-amber-600 pl-5 py-1 text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
              &ldquo;{founderMessage.quote}&rdquo;
            </blockquote>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {founderMessage.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
