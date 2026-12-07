import type { CategoryInfo } from "@/lib/supabase/types";

export const EDITORIAL_CATEGORIES: CategoryInfo[] = [
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    description:
      "Core enterprise defense, critical infrastructure protection, vulnerability disclosures, and national cyber resilience reporting.",
    accentLabel: "CORE INTEL",
  },
  {
    slug: "financial-security",
    name: "Financial Security",
    description:
      "Banking fraud intelligence, UPI and payment rail hardening, RBI regulatory directives, and fintech threat telemetry.",
    accentLabel: "BFSI & FINTECH",
  },
  {
    slug: "crypto-blockchain",
    name: "Crypto & Blockchain",
    description:
      "Smart contract exploit analysis, exchange custody security, cross-chain bridge vulnerabilities, and on-chain forensics.",
    accentLabel: "WEB3 & ON-CHAIN",
  },
  {
    slug: "government-advisories",
    name: "Government Advisories",
    description:
      "Official CERT-In bulletins, NCIIPC critical sector alerts, MeitY policy updates, and public-sector security directives.",
    accentLabel: "CERT-IN & POLICY",
  },
  {
    slug: "threat-research",
    name: "Threat Research",
    description:
      "APT campaign tracking, malware reverse engineering, zero-day exploitation trends, and adversary infrastructure mapping.",
    accentLabel: "APT & MALWARE",
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return EDITORIAL_CATEGORIES.find(
    (cat) => cat.slug.toLowerCase() === slug.toLowerCase()
  );
}

export function normalizeCategorySlug(raw?: string | null): string {
  if (!raw) return "cybersecurity";
  const normalized = raw
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (
    normalized.includes("financial") ||
    normalized.includes("banking") ||
    normalized.includes("bfsi") ||
    normalized.includes("fintech")
  ) {
    return "financial-security";
  }
  if (
    normalized.includes("crypto") ||
    normalized.includes("blockchain") ||
    normalized.includes("web3") ||
    normalized.includes("defi")
  ) {
    return "crypto-blockchain";
  }
  if (
    normalized.includes("government") ||
    normalized.includes("advisories") ||
    normalized.includes("advisory") ||
    normalized.includes("cert-in") ||
    normalized.includes("policy")
  ) {
    return "government-advisories";
  }
  if (
    normalized.includes("threat") ||
    normalized.includes("research") ||
    normalized.includes("malware") ||
    normalized.includes("apt")
  ) {
    return "threat-research";
  }
  return "cybersecurity";
}
