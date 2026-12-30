export const COURSE_CATEGORIES = [
  { value: "DATA_SCIENCE", label: "Data Science", color: "blue" },
  { value: "AI", label: "Artificial Intelligence", color: "purple" },
  { value: "BIOINFORMATICS", label: "Bioinformatics", color: "green" },
  { value: "RESEARCH", label: "Research", color: "orange" },
] as const;

export const COURSE_LEVELS = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
] as const;

export const COURSE_STATUSES = [
  { value: "DRAFT", label: "Draft" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ARCHIVED", label: "Archived" },
] as const;

export const SERVICE_CATEGORIES = [
  { value: "AI_AUTOMATION", label: "AI Automation" },
  { value: "WEB_DEVELOPMENT", label: "Web Development" },
  { value: "APP_DEVELOPMENT", label: "App Development" },
  { value: "CONSULTING", label: "Consulting" },
  { value: "OTHER", label: "Other" },
] as const;

export const getCategoryLabel = (value: string) =>
  COURSE_CATEGORIES.find((c) => c.value === value)?.label ?? value;

export const getLevelLabel = (value: string) =>
  COURSE_LEVELS.find((l) => l.value === value)?.label ?? value;

export const getCategoryColor = (value: string) =>
  COURSE_CATEGORIES.find((c) => c.value === value)?.color ?? "blue";
