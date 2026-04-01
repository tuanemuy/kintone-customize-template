import { ResultAsync } from "neverthrow";

export type HandleError = {
  message: string;
};

/**
 * Wrap a use case function call with error handling.
 *
 * Returns a ResultAsync that captures any thrown errors
 * and maps them to HandleError with a user-friendly message.
 */
export function handleUseCase<T>(
  fn: () => Promise<T>,
): ResultAsync<T, HandleError> {
  return ResultAsync.fromThrowable(fn, (error) => error)()
    .orTee((error) => {
      console.error(error);
    })
    .mapErr((error) => ({
      message: formatErrorMessage(error),
    }));
}

/**
 * Format error message for user display.
 */
function formatErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "予期しないエラーが発生しました";
}
