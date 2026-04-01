export type RecordEventType =
  | "create.show"
  | "create.submit"
  | "create.submit.success"
  | "edit.show"
  | "edit.submit"
  | "edit.submit.success"
  | "detail.show"
  | "detail.delete.submit"
  | "detail.process.proceed"
  | "print.show"
  | "index.show"
  | "index.edit.show"
  | "index.edit.submit"
  | "index.edit.submit.success"
  | "index.delete.submit"
  | `create.change.${string}`
  | `edit.change.${string}`
  | `index.edit.change.${string}`;

export type RecordEventObject = {
  type: string;
  appId: number;
  recordId?: number;
  record: Record<string, { value: string }>;
};

export type RecordEventHandler = (
  event: RecordEventObject,
) => RecordEventObject | false | Promise<RecordEventObject>;

export type RecordEventHandlerMap = {
  [K in RecordEventType]?: RecordEventHandler;
};

const eventsWithMobile = new Set<string>([
  "create.show",
  "create.submit",
  "edit.show",
  "edit.submit",
  "detail.show",
  "detail.delete.submit",
  "detail.process.proceed",
  "index.show",
]);

function hasMobileVariant(eventType: string): boolean {
  if (eventsWithMobile.has(eventType)) return true;
  return (
    eventType.startsWith("create.change.") ||
    eventType.startsWith("edit.change.")
  );
}

function resolveKintoneEvents(eventType: string): string[] {
  const desktop = `app.record.${eventType}`;
  if (hasMobileVariant(eventType)) {
    return [desktop, `mobile.app.record.${eventType}`];
  }
  return [desktop];
}

export function registerEventHandlers(handlers: RecordEventHandlerMap): void {
  for (const [eventType, handler] of Object.entries(handlers)) {
    if (!handler) continue;
    const events = resolveKintoneEvents(eventType);
    kintone.events.on(events, handler);
  }
}
