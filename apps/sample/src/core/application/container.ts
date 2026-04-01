// TODO: Import port interfaces and define the DI container type
//
// Example:
// import type { SampleRepository } from "../domain/sample/ports/sampleRepository";
//
// export type Container = Readonly<{
//   sampleRepository: SampleRepository;
// }>;

export type Container = Readonly<Record<string, never>>;
