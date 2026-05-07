"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function HeroSection() {
  const [selectedFocus, setSelectedFocus] = useState<
    "architecture" | "platforms" | "performance" | null
  >(null);

  return (
    <section className="min-h-screen relative overflow-hidden py-24 md:py-0">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-8 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
            <h1 className="text-4xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500">
              Shivprasad Bele
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              Frontend Engineer
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
              Frontend Engineer with 4 years of experience building scalable,
              high-performance web applications using React.js, Next.js, and
              TypeScript. Specialized in reusable component libraries,
              micro-frontend architectures, and schema-driven UI platforms for
              enterprise applications.
            </p>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
              Frontend Engineer at{" "}
              <span className="text-blue-400">Josh Software Pvt. Ltd.</span>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8">
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-blue-500/10 rounded-full text-blue-400 text-xs md:text-sm">
              TypeScript
            </span>
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-purple-500/10 rounded-full text-purple-400 text-xs md:text-sm">
              React.js and Next.js
            </span>
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-teal-500/10 rounded-full text-teal-400 text-xs md:text-sm">
              Micro-Frontends
            </span>
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-amber-500/10 rounded-full text-amber-400 text-xs md:text-sm">
              Schema-Driven UI
            </span>
          </div>
        </motion.div>

        <div className="w-full max-w-5xl mx-auto relative px-2 md:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 p-4 md:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div
                className={`p-4 md:p-6 rounded-lg transition-colors border-2 ${
                  selectedFocus === "architecture"
                    ? "bg-blue-500/20 border-blue-500/50"
                    : "bg-gray-800/50 hover:bg-gray-800/80 border-transparent"
                }`}
                onMouseEnter={() => setSelectedFocus("architecture")}
                onMouseLeave={() => setSelectedFocus(null)}
              >
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-blue-400">
                  Architecture
                </h3>
                <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Micro-frontend module design
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Generic host application frameworks
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Reusable component libraries
                  </li>
                </ul>
              </div>

              <div
                className={`p-4 md:p-6 rounded-lg transition-colors border-2 ${
                  selectedFocus === "platforms"
                    ? "bg-purple-500/20 border-purple-500/50"
                    : "bg-gray-800/50 hover:bg-gray-800/80 border-transparent"
                }`}
                onMouseEnter={() => setSelectedFocus("platforms")}
                onMouseLeave={() => setSelectedFocus(null)}
              >
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-purple-400">
                  UI Platforms
                </h3>
                <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    Schema-driven rendering engines
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    Dynamic forms and configurable layouts
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    Hierarchical data interfaces
                  </li>
                </ul>
              </div>

              <div
                className={`p-4 md:p-6 rounded-lg transition-colors border-2 ${
                  selectedFocus === "performance"
                    ? "bg-teal-500/20 border-teal-500/50"
                    : "bg-gray-800/50 hover:bg-gray-800/80 border-transparent"
                }`}
                onMouseEnter={() => setSelectedFocus("performance")}
                onMouseLeave={() => setSelectedFocus(null)}
              >
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-teal-400">
                  Performance
                </h3>
                <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                    Lazy loading and code splitting
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                    Optimized state management
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                    Maintainable frontend tooling
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
