"use client";

import { motion } from "framer-motion";

const engagements = [
  {
    client: "HDFC Bank (FYNDNA)",
    title: "Frontend Engineer",
    company: "Josh Software Pvt. Ltd.",
    period: "2022 - Present",
    accent: "text-blue-400",
    highlights: [
      "Developed a scalable micro-frontend offer management platform using React.js and TypeScript, enabling independent frontend module deployments.",
      "Built a generic host application framework to eliminate repeated container setup and support configurable layouts and extensible features.",
      "Designed reusable React components to render hierarchical data structures with optimized state management.",
      "Contributed to the migration of legacy frontend applications to modern React.js, TypeScript, and modular architecture.",
    ],
  },
  {
    client: "Dubai Technologies",
    title: "Frontend Engineer",
    company: "Josh Software Pvt. Ltd.",
    period: "2022 - Present",
    accent: "text-teal-400",
    highlights: [
      "Developed core features for a low-code and no-code frontend platform including conditional rendering, dynamic forms, and configurable layouts.",
      "Built a JSON-driven UI rendering engine using recursive React components for dynamic schema-based UI generation.",
      "Created a reusable Ant Design component library with i18n and RTL support, improving UI consistency and development speed.",
      "Optimized frontend performance with lazy loading, code splitting, and rendering improvements.",
    ],
  },
];

const supportCards = [
  {
    title: "Earlier Experience",
    accent: "text-purple-400",
    lines: [
      "Frontend Engineer Intern at Josh Software Pvt. Ltd.",
      "Developed reusable React components, managed global state using Redux, and wrote unit tests with Jest.",
    ],
  },
  {
    title: "Achievements",
    accent: "text-amber-400",
    lines: [
      "Recognized for frontend architecture contributions and technical ownership across enterprise applications.",
      "Delivered scalable UI platforms and schema-driven frontend systems for banking and low-code solutions.",
    ],
  },
  {
    title: "Education",
    accent: "text-emerald-400",
    lines: [
      "Walchand College of Engineering, Sangli",
      "B.Tech in Computer Science Engineering",
      "2018 - 2022 | CGPA: 7.6",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-3">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Enterprise frontend work across banking and platform products
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Production experience focused on scalable React architecture,
            reusable UI systems, and maintainable delivery for enterprise
            applications.
          </p>
        </motion.div>

        <div className="space-y-6">
          {engagements.map((engagement, index) => (
            <motion.div
              key={engagement.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 md:p-8"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <p
                    className={`text-sm font-semibold uppercase tracking-wide mb-2 ${engagement.accent}`}
                  >
                    {engagement.client}
                  </p>
                  <h3 className="text-2xl font-bold">{engagement.title}</h3>
                  <p className="text-gray-400">{engagement.company}</p>
                </div>
                <span className="inline-flex w-fit rounded-full border border-gray-700 bg-black/30 px-4 py-2 text-sm text-gray-300">
                  {engagement.period}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {engagement.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-xl border border-gray-800 bg-black/20 p-4 text-sm leading-6 text-gray-300"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {supportCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-gray-800 bg-gray-900/40 p-5"
            >
              <h3
                className={`text-sm font-semibold uppercase tracking-wide mb-4 ${card.accent}`}
              >
                {card.title}
              </h3>
              <div className="space-y-3 text-sm leading-6 text-gray-300">
                {card.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
