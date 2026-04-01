/// <reference types="vite/client" />

interface ImportMetaEnv {
  // TODO: Add app-specific env vars
  // readonly VITE_APP_ID_EXAMPLE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
