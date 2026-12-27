import type { LucideIcon } from "lucide-react";

export type NavItem = { label: string; href: string; id: string };

export type ServiceVariant = "cobalt" | "outline" | "carbon" | "ice" | "white" | "wide";

export type Service = {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  variant: ServiceVariant;
};

export type WorkflowNode = {
  id: string;
  step: string;
  title: string;
  role: string;
  description: string;
  integrations: { label: string; icon: LucideIcon }[];
  icon: LucideIcon;
};

export type ProcessStep = { number: string; title: string; description: string };

export type Project = {
  slug: string;
  index: string;
  title: string;
  label: "Concept Project" | "Solution Demonstration";
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  visual: "pipeline" | "support" | "engine";
};

export type Faq = { question: string; answer: string };

export type SocialLink = { label: string; href: string };
