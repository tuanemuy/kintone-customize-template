// TODO: Implement kintone adapter for the repository port
// Adapters implement the port interfaces using kintone REST API.
//
// Example:
// import { KintoneRestAPIClient } from "@kintone/rest-api-client";
// import type { SampleRepository } from "../../domain/sample/ports/sampleRepository";
// import type { SampleData } from "../../domain/sample/entity";
//
// export class KintoneSampleRepository implements SampleRepository {
//   private readonly client: KintoneRestAPIClient;
//   private readonly appId: string;
//
//   constructor(appId: string) {
//     this.client = new KintoneRestAPIClient();
//     this.appId = appId;
//   }
//
//   async findById(id: string): Promise<SampleData | null> {
//     const { records } = await this.client.record.getRecords({
//       app: this.appId,
//       query: `id = "${id}"`,
//     });
//     if (records.length === 0) return null;
//     // Map kintone record to domain entity
//     return { ... };
//   }
//
//   async create(data: SampleData): Promise<{ id: string; recordId: string }> {
//     const { id } = await this.client.record.addRecord({
//       app: this.appId,
//       record: { ... },
//     });
//     return { id: data.id, recordId: id };
//   }
// }
