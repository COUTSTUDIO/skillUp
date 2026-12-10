import { instructorGet, instructorPost } from './instructorApi';

const id = encodeURIComponent;

export function getAttendance(batchId, date) {
  return instructorGet(`/instructor/batches/${id(batchId)}/attendance`, { date });
}

export function saveAttendance(batchId, date, records) {
  return instructorPost(`/instructor/batches/${id(batchId)}/attendance`, { date, records });
}
