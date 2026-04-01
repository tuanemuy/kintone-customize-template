// TODO: Define app-specific configuration
type AppConfig = Readonly<{
  // exampleAppId: string;
}>;

export function getConfig(): AppConfig {
  return {
    // exampleAppId: import.meta.env.VITE_APP_ID_EXAMPLE ?? "",
  };
}
