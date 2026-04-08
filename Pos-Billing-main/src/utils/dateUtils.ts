import { format, parseISO, startOfDay, endOfDay } from "date-fns";

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "dd/MM/yyyy");
}

export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "dd/MM/yyyy HH:mm:ss");
}

export function formatTime(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "HH:mm:ss");
}

export function getDateRangeParams(
  startDate: Date,
  endDate: Date
): { from: string; to: string } {
  return {
    from: format(startOfDay(startDate), "yyyy-MM-dd"),
    to: format(endOfDay(endDate), "yyyy-MM-dd"),
  };
}

export function today(): string {
  return format(startOfDay(new Date()), "yyyy-MM-dd");
}
