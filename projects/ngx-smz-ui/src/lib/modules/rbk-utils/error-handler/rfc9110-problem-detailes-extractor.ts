import { HttpErrorResponse } from '@angular/common/http';

interface SafeExceptionResponseLike {
  type: string;
  detail: string;
  errors?: undefined;
}

interface ValidationExceptionResponseLike {
  type: string;
  detail: string;
  errors: Record<string, string[]>;
}

interface RfcProblemDetailsBaseLike {
  type?: unknown;
  detail?: unknown;
  errors?: unknown;
}

function isStringArrayLike(value: unknown): value is string[] {
  if (!Array.isArray(value)) {
    return false;
  }

  return value.every((entry) => typeof entry === 'string');
}

function isRfcProblemDetailsBaseLike(errorValue: unknown): errorValue is RfcProblemDetailsBaseLike {
  if (typeof errorValue !== 'object' || errorValue === null) {
    return false;
  }

  return true;
}

function isSafeExceptionResponseLike(
  errorValue: unknown,
  rfcTypeValue: string,
): errorValue is SafeExceptionResponseLike {
  if (!isRfcProblemDetailsBaseLike(errorValue)) {
    return false;
  }

  const typedErrorValue = errorValue as RfcProblemDetailsBaseLike;

  const isCorrectType = typedErrorValue.type === rfcTypeValue;
  const isDetailString = typeof typedErrorValue.detail === 'string';
  const isErrorsAbsent = typeof typedErrorValue.errors === 'undefined';

  if (!isCorrectType) {
    return false;
  }

  if (!isDetailString) {
    return false;
  }

  if (!isErrorsAbsent) {
    return false;
  }

  return true;
}

function isValidationExceptionResponseLike(
  errorValue: unknown,
  rfcTypeValue: string,
): errorValue is ValidationExceptionResponseLike {
  if (!isRfcProblemDetailsBaseLike(errorValue)) {
    return false;
  }

  const typedErrorValue = errorValue as RfcProblemDetailsBaseLike;

  const isCorrectType = typedErrorValue.type === rfcTypeValue;
  const isDetailString = typeof typedErrorValue.detail === 'string';
  const errorsValue = typedErrorValue.errors;

  if (!isCorrectType) {
    return false;
  }

  if (!isDetailString) {
    return false;
  }

  if (typeof errorsValue !== 'object' || errorsValue === null || Array.isArray(errorsValue)) {
    return false;
  }

  const errorsRecord = errorsValue as Record<string, unknown>;
  const errorArrays = Object.values(errorsRecord);

  for (const errorArray of errorArrays) {
    if (!isStringArrayLike(errorArray)) {
      return false;
    }
  }

  return true;
}

export function extractRfc9110ProblemDetails(error: unknown): string[] {
  const errorMessages: string[] = [];

  const errorPayload: unknown = error instanceof HttpErrorResponse ? error.error : error;

  const rfcTypeValue = 'https://tools.ietf.org/html/rfc9110#section-15.5.1';

  if (isSafeExceptionResponseLike(errorPayload, rfcTypeValue)) {
    errorMessages.push(errorPayload.detail);

    return errorMessages;
  }

  if (isValidationExceptionResponseLike(errorPayload, rfcTypeValue)) {
    const validationDetail = errorPayload.detail;

    const errorItems: string[] = [];

    for (const errorValues of Object.values(errorPayload.errors)) {
      errorItems.push(...errorValues);
    }

    if (errorItems.length === 0) {
      errorMessages.push(validationDetail);

      return errorMessages;
    }

    errorMessages.push(validationDetail);
    errorMessages.push(...errorItems);

    return errorMessages;
  }

  if (typeof errorPayload === 'string') {
    errorMessages.push(errorPayload);
  }

  return errorMessages;
}
