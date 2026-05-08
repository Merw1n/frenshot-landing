export const FAQ_IDS = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;
export type FaqId = (typeof FAQ_IDS)[number];
