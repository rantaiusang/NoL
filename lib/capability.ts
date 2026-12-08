import type { CapabilityStage, Domain } from "@/content/expertise";
import type { Status } from "@/components/ui/StatusBadge";

/** Reading order for the legend. */
export const stageProgression: CapabilityStage[] = [
  "learning",
  "practicing",
  "demonstrated",
  "future",
];

export const stageToStatus: Record<CapabilityStage, Status> = {
  learning: "actively-studying",
  practicing: "practicing",
  demonstrated: "demonstrated",
  future: "future-specialization",
};

/** Highest stage actually present in a domain's data. */
export function peakStage(domain: Domain): CapabilityStage {
  for (let i = stageProgression.length - 1; i >= 0; i--) {
    if (domain.stages.some((s) => s.stage === stageProgression[i])) {
      return stageProgression[i];
    }
  }
  return "learning";
}
