"use client";

import { motion } from "framer-motion";

type DiagramTone = "blue" | "purple" | "teal" | "green" | "amber";

type DiagramNode = {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
  tone: DiagramTone;
};

type DiagramConnector = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

type ProjectGroup = {
  title: string;
  accent: string;
  items: string[];
};

type Project = {
  title: string;
  client: string;
  summary: string;
  groups: ProjectGroup[];
  outcomes: string[];
  architectureTitle: string;
  nodes: DiagramNode[];
  connectors: DiagramConnector[];
};

const toneClasses: Record<DiagramTone, string> = {
  blue: "fill-blue-500/20 stroke-blue-500",
  purple: "fill-purple-500/20 stroke-purple-500",
  teal: "fill-teal-500/20 stroke-teal-500",
  green: "fill-green-500/20 stroke-green-500",
  amber: "fill-amber-500/20 stroke-amber-500",
};

const projects: Project[] = [
  {
    title: "Offer Management Platform",
    client: "HDFC Bank (FYNDNA)",
    summary:
      "Built a scalable offer management platform around micro-frontends so banking modules could ship independently without duplicating shell-level setup.",
    groups: [
      {
        title: "Architecture",
        accent: "text-blue-400",
        items: [
          "Micro-frontend module boundaries",
          "Shared host shell and layout contracts",
          "Independent deployment support",
        ],
      },
      {
        title: "Frontend Systems",
        accent: "text-purple-400",
        items: [
          "Hierarchical data components",
          "TypeScript-first React patterns",
          "Migration from legacy frontend flows",
        ],
      },
    ],
    outcomes: [
      "Enabled independent frontend module deployments.",
      "Improved maintainability across evolving banking flows.",
      "Reduced repeated platform setup through shared host capabilities.",
    ],
    architectureTitle: "Micro-Frontend Delivery Architecture",
    nodes: [
      {
        x: 130,
        y: 20,
        width: 140,
        height: 40,
        lines: ["Host Application", "Shell"],
        tone: "blue",
      },
      {
        x: 20,
        y: 95,
        width: 110,
        height: 40,
        lines: ["Offers", "Module"],
        tone: "purple",
      },
      {
        x: 145,
        y: 95,
        width: 110,
        height: 40,
        lines: ["Rules", "Module"],
        tone: "teal",
      },
      {
        x: 270,
        y: 95,
        width: 110,
        height: 40,
        lines: ["Analytics", "Module"],
        tone: "green",
      },
      {
        x: 55,
        y: 185,
        width: 120,
        height: 40,
        lines: ["Shared Design", "System"],
        tone: "amber",
      },
      {
        x: 225,
        y: 185,
        width: 120,
        height: 40,
        lines: ["Config and API", "Contracts"],
        tone: "blue",
      },
    ],
    connectors: [
      { x1: 200, y1: 60, x2: 75, y2: 95 },
      { x1: 200, y1: 60, x2: 200, y2: 95 },
      { x1: 200, y1: 60, x2: 325, y2: 95 },
      { x1: 75, y1: 135, x2: 115, y2: 185 },
      { x1: 200, y1: 135, x2: 285, y2: 185 },
      { x1: 325, y1: 135, x2: 285, y2: 185 },
    ],
  },
  {
    title: "Generic Host Application Framework",
    client: "HDFC Bank (FYNDNA)",
    summary:
      "Created a reusable host application framework to remove repeated container wiring, support configurable layouts, and expose extension points for new modules.",
    groups: [
      {
        title: "Platform Capabilities",
        accent: "text-blue-400",
        items: [
          "Configurable page layouts",
          "Shared navigation and shell behavior",
          "Extensible feature integration points",
        ],
      },
      {
        title: "Engineering Impact",
        accent: "text-purple-400",
        items: [
          "Reduced boilerplate across new modules",
          "Simplified onboarding for teams",
          "Standardized container-level patterns",
        ],
      },
    ],
    outcomes: [
      "Eliminated repeated container setup work.",
      "Improved consistency across frontend modules.",
      "Made platform features easier to extend over time.",
    ],
    architectureTitle: "Host Framework Composition",
    nodes: [
      {
        x: 120,
        y: 20,
        width: 160,
        height: 40,
        lines: ["Bootstrap and", "Routing Layer"],
        tone: "blue",
      },
      {
        x: 20,
        y: 95,
        width: 110,
        height: 40,
        lines: ["Layout", "Engine"],
        tone: "purple",
      },
      {
        x: 145,
        y: 95,
        width: 110,
        height: 40,
        lines: ["Feature", "Registry"],
        tone: "teal",
      },
      {
        x: 270,
        y: 95,
        width: 110,
        height: 40,
        lines: ["Access", "Control"],
        tone: "green",
      },
      {
        x: 105,
        y: 185,
        width: 190,
        height: 40,
        lines: ["Shared Shell Services", "and Extension Hooks"],
        tone: "amber",
      },
    ],
    connectors: [
      { x1: 200, y1: 60, x2: 75, y2: 95 },
      { x1: 200, y1: 60, x2: 200, y2: 95 },
      { x1: 200, y1: 60, x2: 325, y2: 95 },
      { x1: 75, y1: 135, x2: 200, y2: 185 },
      { x1: 200, y1: 135, x2: 200, y2: 185 },
      { x1: 325, y1: 135, x2: 200, y2: 185 },
    ],
  },
  {
    title: "Low-Code and No-Code Frontend Platform",
    client: "Dubai Technologies",
    summary:
      "Developed core low-code platform features for schema-based UI generation, configurable layouts, conditional rendering, and dynamic form experiences.",
    groups: [
      {
        title: "Rendering Engine",
        accent: "text-blue-400",
        items: [
          "JSON-driven recursive UI rendering",
          "Dynamic forms and validation flows",
          "Conditional rendering for configurable screens",
        ],
      },
      {
        title: "Platform Tooling",
        accent: "text-purple-400",
        items: [
          "Reusable Ant Design component library",
          "i18n and RTL support",
          "Lazy loading and code splitting",
        ],
      },
    ],
    outcomes: [
      "Enabled dynamic schema-based UI generation.",
      "Improved UI consistency through reusable components.",
      "Optimized frontend performance for large builder screens.",
    ],
    architectureTitle: "Schema-Driven Builder Architecture",
    nodes: [
      {
        x: 20,
        y: 20,
        width: 360,
        height: 40,
        lines: ["Schema Editor and Layout Configurator"],
        tone: "blue",
      },
      {
        x: 20,
        y: 80,
        width: 360,
        height: 40,
        lines: ["Recursive Rendering Engine and Validation Rules"],
        tone: "purple",
      },
      {
        x: 20,
        y: 140,
        width: 360,
        height: 40,
        lines: ["Reusable Ant Design Component Library", "with i18n and RTL"],
        tone: "teal",
      },
      {
        x: 20,
        y: 200,
        width: 360,
        height: 40,
        lines: ["Live Preview Runtime with Lazy Loading", "and Optimized Rendering"],
        tone: "green",
      },
    ],
    connectors: [
      { x1: 200, y1: 60, x2: 200, y2: 80 },
      { x1: 200, y1: 120, x2: 200, y2: 140 },
      { x1: 200, y1: 180, x2: 200, y2: 200 },
    ],
  },
  {
    title: "Coffee Curtain Up Event Management Suite",
    client: "Previous Project",
    summary:
      "Built and deployed three interconnected applications for managing events, venues, news, and media for a major New York City cultural event.",
    groups: [
      {
        title: "Platform Features",
        accent: "text-blue-400",
        items: [
          "Event, venue, and user management",
          "News publishing and content syndication",
          "Admin dashboards with role control",
        ],
      },
      {
        title: "Delivery Stack",
        accent: "text-purple-400",
        items: [
          "Node.js and Express REST APIs",
          "MongoDB with Mongoose models",
          "AWS S3, Google Drive, and SES integration",
        ],
      },
    ],
    outcomes: [
      "Delivered an end-to-end platform in six weeks.",
      "Supported seamless RSVP flows for more than 5K attendees.",
      "Reused most of the code across three connected applications.",
    ],
    architectureTitle: "Platform Service Overview",
    nodes: [
      {
        x: 20,
        y: 20,
        width: 110,
        height: 40,
        lines: ["User", "API"],
        tone: "blue",
      },
      {
        x: 145,
        y: 20,
        width: 110,
        height: 40,
        lines: ["Event", "API"],
        tone: "blue",
      },
      {
        x: 270,
        y: 20,
        width: 110,
        height: 40,
        lines: ["Upload", "API"],
        tone: "blue",
      },
      {
        x: 20,
        y: 100,
        width: 170,
        height: 40,
        lines: ["MongoDB for Event", "and User Data"],
        tone: "purple",
      },
      {
        x: 210,
        y: 100,
        width: 170,
        height: 40,
        lines: ["AWS S3 and Google", "Drive Storage"],
        tone: "teal",
      },
      {
        x: 105,
        y: 180,
        width: 190,
        height: 40,
        lines: ["SES Email Notifications", "and Alerts"],
        tone: "green",
      },
    ],
    connectors: [
      { x1: 75, y1: 60, x2: 75, y2: 100 },
      { x1: 200, y1: 60, x2: 200, y2: 100 },
      { x1: 325, y1: 60, x2: 325, y2: 100 },
      { x1: 200, y1: 140, x2: 200, y2: 180 },
    ],
  },
];

function ArchitectureDiagram({
  title,
  nodes,
  connectors,
}: {
  title: string;
  nodes: DiagramNode[];
  connectors: DiagramConnector[];
}) {
  return (
    <div className="bg-black/30 rounded-xl p-6">
      <h4 className="text-sm font-semibold text-gray-400 mb-4">{title}</h4>
      <div className="aspect-[4/3] bg-black/50 rounded-lg p-4">
        <svg className="w-full h-full" viewBox="0 0 400 300">
          <g className="stroke-gray-600" strokeWidth="1">
            {connectors.map((connector, index) => (
              <line
                key={`${connector.x1}-${connector.y1}-${connector.x2}-${connector.y2}-${index}`}
                x1={connector.x1}
                y1={connector.y1}
                x2={connector.x2}
                y2={connector.y2}
              />
            ))}
          </g>

          {nodes.map((node, index) => (
            <g key={`${node.x}-${node.y}-${index}`}>
              <rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                rx="4"
                className={toneClasses[node.tone]}
                strokeWidth="1"
              />
              <text
                x={node.x + node.width / 2}
                y={node.y + node.height / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-gray-300 text-[11px]"
              >
                {node.lines.map((line, lineIndex) => (
                  <tspan
                    key={`${line}-${lineIndex}`}
                    x={node.x + node.width / 2}
                    dy={lineIndex === 0 ? node.lines.length > 1 ? "-0.45em" : "0" : "1.1em"}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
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
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Current platform work plus earlier product builds
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Resume-aligned project highlights with architecture views for each
            build, while keeping the earlier work from the original portfolio.
          </p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800"
            >
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
                        {project.client}
                      </p>
                      <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                      <p className="text-gray-400">{project.summary}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {project.groups.map((group) => (
                        <div key={group.title}>
                          <h4 className={`text-sm font-semibold mb-3 ${group.accent}`}>
                            {group.title}
                          </h4>
                          <ul className="space-y-2 text-sm text-gray-400">
                            {group.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-teal-400">
                        Key Outcomes
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-400">
                        {project.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-400" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <ArchitectureDiagram
                    title={project.architectureTitle}
                    nodes={project.nodes}
                    connectors={project.connectors}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
