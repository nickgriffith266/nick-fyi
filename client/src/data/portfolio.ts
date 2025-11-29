// todo: remove mock functionality - replace with real data

export interface WorkItem {
  id: string;
  name: string;
  tagline: string;
  role: string;
  tools: string[];
  timeline: string;
  description: string;
  context: string;
  isProject: boolean;
}

export const workItems: WorkItem[] = [
  {
    id: "verusen",
    name: "Verusen",
    tagline: "AI-powered materials intelligence platform",
    role: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Led product design for the core platform experience.",
    tools: ["Figma", "React", "TypeScript", "GraphQL", "AWS"],
    timeline: "2022 - Present",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    context: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl nec ultricies lacinia, nisl nisl aliquam nisl, nec aliquam nisl nisl sit amet nisl. Duis aute irure dolor in reprehenderit.",
    isProject: false,
  },
  {
    id: "blue-yonder",
    name: "Blue Yonder",
    tagline: "End-to-end supply chain solutions",
    role: "Lorem ipsum dolor sit amet. Senior designer focused on enterprise dashboard experiences and data visualization.",
    tools: ["Sketch", "React", "D3.js", "Azure", "Storybook"],
    timeline: "2020 - 2022",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    context: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl nec ultricies lacinia. Excepteur sint occaecat cupidatat non proident.",
    isProject: false,
  },
  {
    id: "corva",
    name: "Corva",
    tagline: "Real-time drilling optimization platform",
    role: "Lorem ipsum dolor sit amet, consectetur. Product designer responsible for real-time monitoring interfaces.",
    tools: ["Figma", "Vue.js", "Python", "PostgreSQL", "WebSockets"],
    timeline: "2018 - 2020",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    context: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl nec ultricies lacinia, nisl nisl aliquam nisl.",
    isProject: false,
  },
  {
    id: "o9-solutions",
    name: "o9 Solutions",
    tagline: "AI-powered integrated planning platform",
    role: "Lorem ipsum dolor sit amet. Designer focused on planning and forecasting tools.",
    tools: ["Adobe XD", "Angular", "Java", "Kubernetes", "Elasticsearch"],
    timeline: "2016 - 2018",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    context: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor.",
    isProject: false,
  },
  {
    id: "project-runner",
    name: "Runner's Companion",
    tagline: "Personal running tracker and analytics app",
    role: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Solo designer and developer.",
    tools: ["React Native", "TypeScript", "Node.js", "MongoDB", "Strava API"],
    timeline: "2023",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Personal project to track running metrics.",
    context: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Built to solve a personal need.",
    isProject: true,
  },
  {
    id: "project-design-system",
    name: "Open Design System",
    tagline: "An accessible component library for modern apps",
    role: "Lorem ipsum dolor sit amet. Creator and maintainer of an open-source design system.",
    tools: ["Figma", "React", "Storybook", "Tailwind CSS", "GitHub Actions"],
    timeline: "2022 - Ongoing",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt. An open-source design system with accessibility at its core.",
    context: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Contributing to the design community.",
    isProject: true,
  },
];

export const getWorkItem = (id: string): WorkItem | undefined => {
  return workItems.find((item) => item.id === id);
};
