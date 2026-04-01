// TODO: Define port interfaces (repository contracts)
// Ports define the interface that adapters must implement.
// The domain layer depends only on these interfaces, not on concrete implementations.
//
// Example:
// import type { SampleData } from "../entity";
//
// export type SampleRepository = Readonly<{
//   findById(id: string): Promise<SampleData | null>;
//   create(data: SampleData): Promise<{ id: string; recordId: string }>;
// }>;
