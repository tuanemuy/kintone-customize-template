// TODO: Implement use cases (application services)
// Use cases orchestrate domain logic and adapter calls.
// Each use case is a function that takes a Container and domain-specific input.
//
// Example:
// import type { Container } from "../container";
// import type { SampleData } from "../../domain/sample/entity";
// import { BusinessRuleError } from "../../domain/error";
// import { SampleErrorCode } from "../../domain/sample/errorCode";
//
// type CreateSampleResult = Readonly<{
//   id: string;
//   recordId: string;
// }>;
//
// export async function createSample(
//   container: Container,
//   data: SampleData,
// ): Promise<CreateSampleResult> {
//   if (data.items.length === 0) {
//     throw new BusinessRuleError(
//       SampleErrorCode.EMPTY_ITEMS,
//       "Items must not be empty",
//     );
//   }
//   return container.sampleRepository.create(data);
// }
