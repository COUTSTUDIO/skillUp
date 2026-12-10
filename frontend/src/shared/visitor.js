export function getVisitorId() {
  const visitorId = localStorage.getItem('visitorId');
  return visitorId && visitorId !== 'null' && visitorId !== 'undefined'
    ? visitorId
    : null;
}

export function hasVisitorDetails() {
  return Boolean(getVisitorId());
}
