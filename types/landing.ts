export type FeatureBadge = "ai" | "core";

export type Feature = {
  icon: string;
  name: string;
  description: string;
  badge: FeatureBadge;
};

export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
};
