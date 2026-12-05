export function dayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  if (value < "2020-01-01" || value > dayKey()) return null;
  return value;
}

export function addDays(value: string, count: number) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day + count);
  return dayKey(date);
}

export function startOfWeek(date = new Date()) {
  const local = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const weekday = local.getDay();
  const mondayOffset = weekday === 0 ? -6 : 1 - weekday;
  local.setDate(local.getDate() + mondayOffset);
  return dayKey(local);
}

export function weekKeyForDay(day: string) {
  const [year, month, date] = day.split("-").map(Number);
  return startOfWeek(new Date(year, month - 1, date));
}

export function endOfWeek(weekKey: string) {
  return addDays(weekKey, 6);
}

export function formatDay(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatWeek(weekKey: string) {
  return `${formatDay(weekKey)} to ${formatDay(endOfWeek(weekKey))}`;
}

export function monthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function monthBounds(key: string) {
  const [year, month] = key.split("-").map(Number);
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0);
  return { start: dayKey(start), end: dayKey(end), label: start.toLocaleDateString("en-US", { month: "long", year: "numeric" }) };
}
