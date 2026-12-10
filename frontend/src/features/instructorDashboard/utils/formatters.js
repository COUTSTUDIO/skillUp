/**
 * formatters — turn backend values into display text.
 *
 * Dates are parsed by hand instead of with new Date("2026-11-20"), which
 * treats the string as UTC and can show the previous day in some timezones.
 */

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

const timeFormat = new Intl.DateTimeFormat('en-IN', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

function parseDate(value) {
  if (!value) return null;
  const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function parseTime(value) {
  if (!value) return null;
  const [hours, minutes] = String(value).split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;
  return new Date(2000, 0, 1, hours, minutes);
}

// "2026-11-20" -> "20 Nov 2026"
export function formatDate(value) {
  const date = parseDate(value);
  return date ? dateFormat.format(date) : '—';
}

// "10:30:00" -> "10:30 AM"
export function formatTime(value) {
  const time = parseTime(value);
  return time ? timeFormat.format(time).toUpperCase() : '—';
}

// ("10:30:00", "11:45:00") -> "10:30 AM – 11:45 AM"
export function formatTimeRange(start, end) {
  return `${formatTime(start)} – ${formatTime(end)}`;
}

// "2026-11-20T10:30:00" -> "20 Nov 2026, 10:30 AM"
export function formatDateTime(value) {
  if (!value) return '—';
  const [datePart, timePart] = String(value).split('T');
  return timePart ? `${formatDate(datePart)}, ${formatTime(timePart)}` : formatDate(datePart);
}

// 2048 -> "2 KB", 5767168 -> "5.5 MB"
export function formatFileSize(bytes) {
  const size = Number(bytes);
  if (!size || size < 0) return '0 KB';
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

// Today as "yyyy-mm-dd" in the user's own timezone, for <input type="date">.
// (new Date().toISOString() would give the UTC date, which can be yesterday.)
export function todayInputValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}