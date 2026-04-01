import {
  type RecordEventHandlerMap,
  registerEventHandlers,
} from "@gjc-kintone-task-manager/sdk/eventHandler";
import { type Routes, startRouter } from "@gjc-kintone-task-manager/sdk/router";
import { Toaster } from "@gjc-kintone-task-manager/ui/components/ui/sonner";
import "@gjc-kintone-task-manager/ui/styles/index.css";
import { Details } from "@/routes/details";

// TODO: Define event handlers for kintone record lifecycle events
const eventHandlers: RecordEventHandlerMap = {
  // "index.show": handleIndexShow,
  // "detail.show": handleDetailShow,
  // "create.show": handleCreateShow,
  // "edit.show": handleEditShow,
  // "create.submit": handleSubmit,
  // "edit.submit": handleSubmit,
};

registerEventHandlers(eventHandlers);

// TODO: Define routes to mount React components into kintone UI slots
const routes: Routes = {
  details: { headerMenu: () => <Details /> },
};

startRouter(routes, ({ children }) => (
  <>
    {children}
    <Toaster />
  </>
));
