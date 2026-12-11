export const SKILLS = ["Listening", "Reading", "Writing", "Speaking"] as const;

export type Skill = (typeof SKILLS)[number];

export type StudyLog = {
  id: number;
  skill: Skill;
  minutes: number;
  date: string; // "2026-12-12"
  note: string;
};