import { type ReactNode, StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";

export type PageType = "index" | "details" | "create" | "edit" | "print";

type RouteHandler = () => ReactNode;

type Slots = {
  index: "header" | "headerMenu";
  details: "headerMenu";
  create: "headerMenu";
  edit: "headerMenu";
  print: "headerMenu";
};

/** spaceMount が利用可能なページタイプ（kintone の getSpaceElement が使えるページ） */
type SpaceMountablePageType = "details";

type SpaceMount = {
  elementId: string;
  handler: RouteHandler;
};

export type Routes = {
  [P in PageType]?: Partial<Record<Slots[P], RouteHandler>> &
    (P extends SpaceMountablePageType ? { spaceMount?: SpaceMount[] } : object);
};

export type Layout = (props: { children: ReactNode }) => ReactNode;

type SlotElementGetter = () => HTMLElement | null;

const slotElements: {
  [P in PageType]: Record<Slots[P], SlotElementGetter>;
} = {
  index: {
    header: () => kintone.app.getHeaderSpaceElement(),
    headerMenu: () => kintone.app.getHeaderMenuSpaceElement(),
  },
  details: {
    headerMenu: () => kintone.app.record.getHeaderMenuSpaceElement(),
  },
  create: {
    headerMenu: () => kintone.app.record.getHeaderMenuSpaceElement(),
  },
  edit: {
    headerMenu: () => kintone.app.record.getHeaderMenuSpaceElement(),
  },
  print: {
    headerMenu: () => kintone.app.record.getHeaderMenuSpaceElement(),
  },
};

const CONTAINER_ID = "custom-components";

const rootCache = new Map<HTMLElement, Root>();

function renderSlot(
  root: HTMLElement,
  handler: RouteHandler,
  slot: string,
  layout?: Layout,
): void {
  const containerId = `${CONTAINER_ID}-${slot}`;
  let container = root.querySelector<HTMLElement>(`#${containerId}`);
  if (!container) {
    container = document.createElement("div");
    container.id = containerId;
    root.appendChild(container);
  }

  const content = <div className="custom">{handler()}</div>;

  let reactRoot = rootCache.get(container);
  if (!reactRoot) {
    reactRoot = createRoot(container);
    rootCache.set(container, reactRoot);
  }

  reactRoot.render(
    <StrictMode>{layout ? layout({ children: content }) : content}</StrictMode>,
  );
}

function renderRoute(
  pageType: PageType,
  routes: Routes,
  layout?: Layout,
): void {
  const route = routes[pageType];
  if (!route) return;

  // spaceMount を分離してからスロットベースレンダリング
  const { spaceMount, ...slotHandlers } = route as Record<string, unknown>;

  const elements = slotElements[pageType];
  for (const [slot, handler] of Object.entries(slotHandlers)) {
    if (!handler) continue;
    const getElement = elements[slot as keyof typeof elements];
    if (!getElement) continue;

    const root = getElement();
    if (!root) continue;

    renderSlot(root, handler as RouteHandler, slot, layout);
  }

  // スペース要素マウント（details のみ）
  if (pageType === "details" && Array.isArray(spaceMount)) {
    for (const mount of spaceMount as SpaceMount[]) {
      const spaceEl = kintone.app.record.getSpaceElement(mount.elementId);
      if (!spaceEl) {
        console.warn(`[Router] Space element not found: ${mount.elementId}`);
        continue;
      }
      spaceEl.style.height = "auto";
      renderSlot(spaceEl, mount.handler, mount.elementId, layout);
    }
  }
}

const kintoneEvents: Record<PageType, string[]> = {
  index: ["app.record.index.show", "mobile.app.record.index.show"],
  details: ["app.record.detail.show", "mobile.app.record.detail.show"],
  create: ["app.record.create.show", "mobile.app.record.create.show"],
  edit: ["app.record.edit.show", "mobile.app.record.edit.show"],
  print: ["app.record.print.show"],
};

export function startRouter(routes: Routes, layout?: Layout): void {
  for (const [pageType, events] of Object.entries(kintoneEvents)) {
    kintone.events.on(events, () => {
      renderRoute(pageType as PageType, routes, layout);
    });
  }
}
