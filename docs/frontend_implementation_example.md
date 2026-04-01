# Frontend Implementation Example

## Entry point

```typescript
// src/main.tsx

import { resolveContainer } from "@/core/di/client";
import { type Routes, startRouter } from "@/lib/router";
import "@/styles/index.css";

run();

async function run() {
  try {
    await resolveContainer();
  } catch (e) {
    console.error(e);
    return;
  }

  const routes: Routes = {
    index: () => <PostIndex />,
    details: () => <PostDetails />,
  };

  startRouter(routes, ({ children }) => (
    <>
      {children}
      <Toaster />
    </>
  ));
}
```

## Event handler

```typescript
// src/apps/posts/main.tsx

import {
  type RecordEventHandlerMap,
  registerEventHandlers,
} from "@/lib/eventHandler";

// ...

const eventHandlers: RecordEventHandlerMap = {
  "create.submit": handlePostSubmit,
  "edit.submit": handlePostSubmit,
};
registerEventHandlers(eventHandlers);
```

```typescript
// src/apps/posts/handlers/post.ts

import type { RecordEventObject } from "@/lib/eventHandler";

export function handlePostSubmit(
  event: RecordEventObject,
): RecordEventObject {
  const { record } = event;
  // record のフィールドを加工して返す
  return event;
}
```

`RecordEventType` はデスクトップ・モバイル両方のイベント名を自動解決する。対応イベント一覧:

| イベントタイプ | 説明 |
|---|---|
| `create.show` / `edit.show` / `detail.show` / `index.show` | 画面表示 |
| `create.submit` / `edit.submit` | 保存実行 |
| `create.submit.success` / `edit.submit.success` | 保存成功後 |
| `detail.delete.submit` / `index.delete.submit` | 削除実行 |
| `detail.process.proceed` | プロセス管理アクション実行 |
| `index.edit.show` / `index.edit.submit` / `index.edit.submit.success` | 一覧インライン編集 |
| `create.change.{fieldCode}` / `edit.change.{fieldCode}` / `index.edit.change.{fieldCode}` | フィールド値変更 |

## DI Container (client)

```typescript
// src/core/di/client.ts

let _container: Container | undefined;

export async function resolveContainer(): Promise<Container> {
  const appId = kintone.app.getId();
  if (appId == null) {
    throw new Error("kintone app ID is not available");
  }

  const config = await fetchAppConfig(appId);

  _container = createContainer({
    appId,
    ...config,
  });

  return _container;
}

export function getContainer(): Container {
  if (!_container) {
    throw new Error("Container not initialized. Call resolveContainer() first.");
  }
  return _container;
}
```

## Page component (button action)

```typescript
// src/routes/posts/index.tsx

import { useState } from "react";
import { toast } from "sonner";
import { createPost } from "@/core/application/post/createPost";
import { getContainer } from "@/core/di/client";
import { handleUseCase } from "@/lib/handleUseCase";

export function PostIndex() {
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async () => {
    setIsLoading(true);

    await handleUseCase(() =>
      createPost({
        container: getContainer(),
        input: { content: "Hello" },
      }),
    ).match(
      (output) => toast.success("Successfully created post"),
      (e) => toast.error(`Failed to create post: ${e.message}`
    );
    setIsLoading(false);
  };

  return (
    <div>
      <Button onClick={handleCreate} disabled={isLoading}>
        {isLoading && <Spinner data-icon="inline-start" />}
        Post
      </Button>
    </div>
  );
}
```

## Page component (form submission)

```typescript
// src/routes/posts/create.tsx

import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { createPost } from "@/core/application/post/createPost";
import { getContainer } from "@/core/di/client";
import { handleUseCase } from "@/lib/handleUseCase";

const createPostSchema = z.object({
  title: z.string().min(1, "タイトルを入力してください"),
  content: z.string().min(1, "内容を入力してください"),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof createPostSchema>, string[]>>;

export function PostCreate() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const parsed = createPostSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setIsSubmitting(true);

    await handleUseCase(() =>
      createPost({
        container: getContainer(),
        input: parsed.data,
      }),
    ).match(
      () => toast.success("Successfully created post"),
      (e) => toast.error(`Failed to create post: ${e.message}`),
    );

    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" />
        {fieldErrors.title && <p className="text-destructive">{fieldErrors.title[0]}</p>}
      </div>

      <div>
        <Label htmlFor="content">Content</Label>
        <Textarea id="content" name="content" />
        {fieldErrors.content && <p className="text-destructive">{fieldErrors.content[0]}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting && <Spinner data-icon="inline-start" />}
        Submit
      </Button>
    </form>
  );
}
```
