export type RoadmapStatus = "done" | "active" | "upcoming";

export interface RoadmapMilestone {
  key: string;
  status: RoadmapStatus;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  { key: "waitlist", status: "active" },
  { key: "genesis", status: "upcoming" },
  { key: "founding", status: "upcoming" },
  { key: "launch", status: "upcoming" },
];
