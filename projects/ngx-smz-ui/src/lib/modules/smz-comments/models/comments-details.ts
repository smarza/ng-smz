export interface SmzCommentsDetails {
  username: string;
  avatar: string;

  // Resolution order when rendering: lastUpdated → timestamp → date
  lastUpdated?: Date | string;
  timestamp?: Date | string;
  date?: Date | string;
}

export function resolveCommentDate(details: SmzCommentsDetails | null | undefined): Date | null {
  if (details == null) {
    return null;
  }

  const rawValue = details.lastUpdated ?? details.timestamp ?? details.date;

  if (rawValue == null) {
    return null;
  }

  if (rawValue instanceof Date) {
    return rawValue;
  }

  return new Date(rawValue);
}
