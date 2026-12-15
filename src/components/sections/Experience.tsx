"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

const responsibilities = [
  "Investigated and diagnosed software issues in a live development environment, identifying root causes and classifying them as application defects, configuration or environment failures, or process issues.",
  "Logged, tracked, and verified defect resolutions in Jira in collaboration with the development team, maintaining clear communication on status and priority.",
  "Validated REST APIs for functional behavior, input validation, security, and edge-case scenarios, and documented findings for developers.",
  "Validated POS system pricing, tax, discount, and calculation logic across product variants and order-level scenarios to ensure data accuracy.",
  "Built an automated defect-reporting pipeline that captures system failures and generates structured reports with severity, priority, root cause, and recommended fix, logged to Google Sheets and Jira.",
  "Prepared test cases, test data, and test reports to support consistent, repeatable system verification.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-widest text-slate-500 dark:text-slate-400 uppercase mb-2">
            Professional Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Experience
          </h2>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="absolute left-6 top-0 bottom-0 w-px bg-brand-500/25 hidden md:block" />
          <div className="relative md:ml-16">
            <div className="absolute -left-[4.35rem] top-7 hidden md:flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/20">
              <BriefcaseBusiness className="h-6 w-6" />
            </div>

            <div className="glass glass-hover p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-white/10">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Software QA Intern
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-brand-600 dark:text-brand-400">
                    IdeaZone (Pvt) Ltd.
                  </p>
                </div>

                <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400 md:items-end">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    May 2026 – November 2026
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Kandy, Sri Lanka · On-site
                  </span>
                </div>
              </div>

              <ul className="mt-8 grid gap-4">
                {responsibilities.map((responsibility, index) => (
                  <motion.li
                    key={responsibility}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-3 text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                    <span>{responsibility}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
