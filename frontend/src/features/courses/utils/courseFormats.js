export const normalizeCourseFormat = (value) => {
  const normalized = String(value || '').trim().toUpperCase().replace(/[\s/_-]+/g, '');
  if (normalized === 'ONLINE' || normalized === 'OFFLINE') return normalized;
  if (normalized === 'BOTH' || normalized === 'ONLINEOFFLINE') return 'BOTH';
  return 'BOTH';
};

export const courseFormatOptions = (value) => {
  const format = normalizeCourseFormat(value);
  return format === 'BOTH' ? ['ONLINE', 'OFFLINE'] : [format];
};

export const assignedBatchFormatOptions = (course) => {
  const format = normalizeCourseFormat(course?.instructorFormat || course?.format);
  return format === 'BOTH' ? ['ONLINE', 'OFFLINE'] : [format];
};

export const formatLabel = (value) => ({
  ONLINE: 'Online',
  OFFLINE: 'Offline',
  BOTH: 'Online and offline',
}[normalizeCourseFormat(value)]);
