"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Building2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { companyInfo, visionMission } from "@/data/siteContent";

const missionIcons = [Layers, Cpu, Lightbulb, ShieldCheck, Globe];

function CredentialBadge({ label, badgeUrl, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const FallbackIcon = index === 0 ? Award : Building2;

  return (
    <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-xl px-6 py-4 shadow-xs">
      {!imgFailed ? (
        <div className="flex h-12 w-28 shrink-0 items-center justify-center bg-white">
          <img
            src={badgeUrl}
            alt={label}
            onError={() => setImgFailed(true)}
            className="max-h-11 max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
          <FallbackIcon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <div className="h-8 w-px bg-slate-200 shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold text-slate-900">{label}</span>
    </div>
  );
}

export default function AboutVision() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-slate-50 border-t border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Official Recognition Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
            Official Recognition
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {companyInfo.credentials.map((credential, index) => (
              <CredentialBadge
                key={credential.label}
                label={credential.label}
                badgeUrl={credential.badgeUrl}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Vision & Mission Asymmetric 2-Column Layout */}
        <div
          id="vision"
          className="scroll-mt-24 grid lg:grid-cols-12 gap-10 mt-14 items-start"
        >
          {/* Left Column: Vision Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="bg-white border border-slate-200 border-l-4 border-l-amber-600 rounded-xl p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
                  Our Vision
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
                {visionMission.vision}
              </h2>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Guided by &ldquo;{companyInfo.tagline}&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mission Pillars 01–05 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
            className="lg:col-span-7 space-y-5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
                Our Mission
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Five Pillars Driving Our Work
              </h2>
            </div>

            <div className="space-y-3">
              {visionMission.mission.map((pillar, index) => {
                const Icon = missionIcons[index] || Layers;
                return (
                  <div
                    key={pillar.number}
                    className="flex items-start gap-4 bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 shadow-xs transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold tracking-wider text-amber-700">
                          {pillar.number}
                        </span>
                        <h3 className="text-base font-semibold text-slate-900">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
