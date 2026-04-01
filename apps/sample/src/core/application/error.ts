const SystemErrorCode = {
  EXTERNAL_API_ERROR: "EXTERNAL_API_ERROR",
  UNEXPECTED_ERROR: "UNEXPECTED_ERROR",
} as const;

type SystemErrorCode = (typeof SystemErrorCode)[keyof typeof SystemErrorCode];

export class SystemError extends Error {
  readonly code: SystemErrorCode;

  constructor(code: SystemErrorCode, message: string) {
    super(message);
    this.name = "SystemError";
    this.code = code;
  }
}

const ConflictErrorCode = {
  DUPLICATE_RECORD: "DUPLICATE_RECORD",
} as const;

type ConflictErrorCode =
  (typeof ConflictErrorCode)[keyof typeof ConflictErrorCode];

export class ConflictError extends Error {
  readonly code: ConflictErrorCode;

  constructor(code: ConflictErrorCode, message: string) {
    super(message);
    this.name = "ConflictError";
    this.code = code;
  }
}

const ValidationErrorCode = {
  INVALID_INPUT: "INVALID_INPUT",
} as const;

type ValidationErrorCode =
  (typeof ValidationErrorCode)[keyof typeof ValidationErrorCode];

export class ValidationError extends Error {
  readonly code: ValidationErrorCode;

  constructor(code: ValidationErrorCode, message: string) {
    super(message);
    this.name = "ValidationError";
    this.code = code;
  }
}
