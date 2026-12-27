import { ChartColumn, Cpu, Database, Mail, MessageCircle, Send, Users, Webhook } from "lucide-react";
import type { WorkflowNode } from "@/types";

/**
 * Conceptual automation flow used in the "Smarter Systems" visualisation.
 * This illustrates how OUTSHIFT connects systems — it is not a client integration.
 */
export const workflowNodes: WorkflowNode[] = [
  {
    id: "capture",
    step: "01",
    title: "Lead Capture",
    role: "Every enquiry, one entry point",
    description:
      "Website forms, WhatsApp messages, and emails arrive through webhooks into a single intake, so no lead is lost in a separate inbox.",
    icon: MessageCircle,
    integrations: [
      { label: "WhatsApp", icon: MessageCircle },
      { label: "Email", icon: Mail },
      { label: "Webhooks", icon: Webhook },
    ],
  },
  {
    id: "qualify",
    step: "02",
    title: "AI Qualification",
    role: "Understand intent instantly",
    description:
      "An AI agent reads each enquiry, extracts key details, and scores it against your qualification criteria — in seconds, consistently.",
    icon: Cpu,
    integrations: [{ label: "AI Agents", icon: Cpu }],
  },
  {
    id: "crm",
    step: "03",
    title: "CRM",
    role: "A single source of truth",
    description:
      "Qualified leads are created or updated in your CRM with context, tags, and owner assignment — no copy-and-paste required.",
    icon: Database,
    integrations: [
      { label: "CRM", icon: Database },
      { label: "Webhooks", icon: Webhook },
    ],
  },
  {
    id: "follow-up",
    step: "04",
    title: "Automated Follow-up",
    role: "Timely, personal, consistent",
    description:
      "Personalised messages go out by email or WhatsApp at the right moment, and the sequence pauses automatically when a lead replies.",
    icon: Send,
    integrations: [
      { label: "Email", icon: Mail },
      { label: "WhatsApp", icon: MessageCircle },
    ],
  },
  {
    id: "sales",
    step: "05",
    title: "Sales Team",
    role: "Focus on real conversations",
    description:
      "Your team is notified when a lead is ready, with a summary of the conversation so far — so every call starts informed.",
    icon: Users,
    integrations: [{ label: "CRM", icon: Database }],
  },
  {
    id: "reporting",
    step: "06",
    title: "Reporting",
    role: "See what is working",
    description:
      "Activity across the pipeline flows into live dashboards, giving you a clear view of sources, response times, and conversion stages.",
    icon: ChartColumn,
    integrations: [{ label: "Analytics", icon: ChartColumn }],
  },
];

export const integrationLegend = [
  { label: "WhatsApp", icon: MessageCircle },
  { label: "Email", icon: Mail },
  { label: "CRM", icon: Database },
  { label: "AI Agents", icon: Cpu },
  { label: "Analytics", icon: ChartColumn },
  { label: "Webhooks", icon: Webhook },
];
