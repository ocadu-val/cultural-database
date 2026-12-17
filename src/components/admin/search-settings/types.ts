export type SectionSaveState = "idle" | "saving" | "success" | "error";

export interface TypoFormState {
  enabled: boolean;
  oneTypo: number;
  twoTypos: number;
}
