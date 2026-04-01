// TODO: Define domain-specific error codes
export const SampleErrorCode = {
  // EXAMPLE_NOT_FOUND: "EXAMPLE_NOT_FOUND",
} as const;

export type SampleErrorCode =
  (typeof SampleErrorCode)[keyof typeof SampleErrorCode];
