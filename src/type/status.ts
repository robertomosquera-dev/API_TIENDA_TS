export const STATUS = {
  ENABLE: "ENABLE",
  DISABLE: "DISABLE",
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];