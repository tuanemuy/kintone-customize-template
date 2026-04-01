import type { Container } from "@/core/application/container";

// TODO: Import kintone adapter implementations and initialize with config
//
// Example:
// import { getConfig } from "@/config";
// import { KintoneSampleRepository } from "@/core/adapters/kintone/sampleRepository";

let container: Container | null = null;

export function getContainer(): Container {
  if (container) return container;

  // const config = getConfig();

  container = {
    // sampleRepository: new KintoneSampleRepository(config.sampleAppId),
  };

  return container;
}
