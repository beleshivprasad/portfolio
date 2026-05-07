"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Languages",
    accent: "text-blue-400",
    items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend Frameworks",
    accent: "text-purple-400",
    items: ["React.js", "Next.js"],
  },
  {
    title: "Architecture",
    accent: "text-teal-400",
    items: [
      "Micro-Frontend Architecture",
      "Schema-Driven UI",
      "Component Libraries",
    ],
  },
  {
    title: "State Management",
    accent: "text-amber-400",
    items: ["Redux", "Redux Toolkit", "React Query", "Context API"],
  },
  {
    title: "UI and Styling",
    accent: "text-emerald-400",
    items: [
      "Ant Design",
      "Tailwind CSS",
      "CSS Modules",
      "Responsive UI",
    ],
  },
  {
    title: "Build Tools",
    accent: "text-cyan-400",
    items: ["Webpack", "Babel", "Vite", "Storybook"],
  },
  {
    title: "Testing",
    accent: "text-pink-400",
    items: ["Jest", "React Testing Library"],
  },
  {
    title: "Tools and Platform",
    accent: "text-orange-400",
    items: [
      "Git",
      "GitHub Actions",
      "AWS",
      "Docker",
      "Linux",
      "REST APIs",
      "GraphQL",
    ],
  },
];

export default function SkillsSection() {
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
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frontend systems built for scale
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Experience across architecture, component systems, state
            management, testing, and tooling for enterprise-grade frontend
            applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-gray-800 bg-gray-900/40 p-5"
            >
              <h3
                className={`text-sm font-semibold uppercase tracking-wide mb-4 ${group.accent}`}
              >
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-gray-700 bg-black/30 px-3 py-1.5 text-sm text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
