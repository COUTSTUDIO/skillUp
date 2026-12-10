import React, { useMemo } from 'react';
import DataTable from '../components/DataTable';

const COLUMNS = [
  { key: 'name', label: 'Name', render: (row) => <span className="admin-table__primary">{row.name}</span> },
  { key: 'email', label: 'Email', render: (row) => <span className="admin-table__muted">{row.email}</span> },
  { key: 'phone', label: 'Phone' },
  { key: 'createdAt', label: 'Registered' },
];

const StudentsPage = ({ search, students }) => {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;
    return students.filter((student) =>
      [student.name, student.email, student.phone].some((value) => value?.toLowerCase().includes(q))
    );
  }, [students, search]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <div className="admin-page-head__crumb">Overview / Students</div>
          <h1 className="admin-page-head__title">Students</h1>
          <p className="admin-page-head__subtitle">Student records from the backend.</p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card__toolbar">
          <span className="admin-table__muted">{filtered.length} students</span>
        </div>

        <DataTable
          columns={COLUMNS}
          rows={filtered}
          emptyMessage="No students match your search."
        />
      </div>
    </>
  );
};

export default StudentsPage;
