// TODO: Define value objects using branded types for type-safe IDs
//
// Example:
// export type SampleId = string & { readonly __brand: "SampleId" };
//
// export function createSampleId(prefix: string, seq: number): SampleId {
//   return `${prefix}-${String(seq).padStart(3, "0")}` as SampleId;
// }
