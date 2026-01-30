export type WorkStatus = "looking" | "passive" | "not_looking";

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  workStatus: WorkStatus;
  lastUpdatedAt?: string;
}

export interface WorkStatusUpdatedPayload {
  id: string;
  workStatus: WorkStatus;
}

export interface DomainEvents {
  "freelancer.workStatusUpdated": WorkStatusUpdatedPayload;
}
