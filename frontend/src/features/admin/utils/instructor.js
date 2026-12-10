export const courseIdOf = (course) => course?.id || course?.courseId;

const normalizeFormat = (value) => {
  const normalized = String(value || '').trim().toUpperCase().replace(/[\s/_-]+/g, '');
  if (normalized === 'ONLINE' || normalized === 'OFFLINE') return normalized;
  if (normalized === 'BOTH' || normalized === 'ONLINEOFFLINE') return 'BOTH';
  return 'BOTH';
};

export const assignmentFormatsFor = (course) => {
  const format = normalizeFormat(course?.format);
  if (format === 'BOTH') return ['ONLINE', 'OFFLINE', 'BOTH'];
  return [format];
};

export const assignedCourseAssignmentsOf = (instructor) => {
  if (Array.isArray(instructor?.courseAssignments)) {
    return instructor.courseAssignments.map((item) => ({ courseId: item.courseId || item.id, format: normalizeFormat(item.format) }));
  }
  const list = Array.isArray(instructor?.courseList)
    ? instructor.courseList
    : Array.isArray(instructor?.courses)
      ? instructor.courses
      : [];
  if (list.length) {
    return list.map((course) => ({
      courseId: courseIdOf(course),
      format: normalizeFormat(course.instructorFormat || course.assignmentFormat || course.format),
    })).filter((item) => item.courseId);
  }
  const ids = Array.isArray(instructor?.courseId) ? instructor.courseId
    : Array.isArray(instructor?.courseIds) ? instructor.courseIds : [];
  return ids.map((courseId) => ({ courseId, format: 'BOTH' }));
};

export const assignedCourseIdsOf = (instructor) => {
  if (Array.isArray(instructor?.courseId)) return instructor.courseId;
  if (Array.isArray(instructor?.courseIds)) return instructor.courseIds;
  const list = Array.isArray(instructor?.courseList)
    ? instructor.courseList
    : Array.isArray(instructor?.courses)
      ? instructor.courses
      : [];
  return list.map(courseIdOf).filter(Boolean);
};

export const normalizePhoneNumber = (value) => {
  const phone = String(value || '').trim().replace(/[\s()-]/g, '');
  if (/^\+91\d{10}$/.test(phone)) return phone.slice(3);
  if (/^91\d{10}$/.test(phone)) return phone.slice(2);
  if (/^0\d{10}$/.test(phone)) return phone.slice(1);
  return phone;
};

/**
 * Build the complete InstructorDto payload while allowing only the changed
 * values to be overridden by an edit or course-assignment action.
 */
export const instructorUpdatePayload = (instructor, changes = {}) => {
  const source = { ...instructor, ...changes };
  const payload = {
    name: source.name || source.fullName || '',
    email: source.email || '',
    phoneNumber: normalizePhoneNumber(source.phoneNumber || source.phone),
    bio: source.bio || '',
    specialization: source.specialization || '',
    profileImageUrl: source.profileImageUrl || '',
    courseAssignments: changes.courseAssignments ?? (
      changes.courseId
        ? changes.courseId.map((courseId) => assignedCourseAssignmentsOf(source).find((item) => String(item.courseId) === String(courseId)) || { courseId, format: 'BOTH' })
        : assignedCourseAssignmentsOf(source)
    ),
    status: source.status || 'ACTIVE',
  };

  // Passwords should not normally be returned by the API, but preserve one
  // when the backend explicitly includes it in the instructor state.
  if (source.password) payload.password = source.password;
  return payload;
};
