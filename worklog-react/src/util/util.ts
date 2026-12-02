const isoDateFormat = /^(\d{4})-(\d{2})-(\d{2})(T(\d{2}):(\d{2}):(\d{2}(?:\.\d*)?)((-(\d{2}):(\d{2})|Z)?))?$/;

function isIsoDateString(value: unknown): value is string {
  return typeof value === "string" && isoDateFormat.test(value);
}

export function handleDates(body: unknown): unknown {
  if (body === null || typeof body !== "object")
    return body;

  const record = body as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    const value = record[key];
    if (isIsoDateString(value)) {
      const date = new Date(value);
      if (!Number.isNaN(date.getTime()))
        record[key] = date;
    } else if (value !== null && typeof value === "object") {
      handleDates(value);
    }
  }

  return body;
}

export function errorToString(error: any) {
  const description = error?.detail ?? error?.data?.detail ?? error?.message ?? error;
  const message = typeof description === "string"
    ? description
    : JSON.stringify(description) ?? String(description);

  return error?.status ? `HTTP ${error.status}: ${message}` : message;
}