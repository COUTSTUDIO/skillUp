import React, { useMemo } from 'react';
import DataTable from '../components/DataTable';

const COLUMNS = [
  { key: 'name', label: 'Name', render: (row) => <span className="admin-table__primary">{row.name}</span> },
  { key: 'email', label: 'Email', render: (row) => <span className="admin-table__muted">{row.email}</span> },
  { key: 'phoneNumber', label: 'Phone' },
  {
    key: 'demoClassTaken',
    label: 'Demo class',
    render: (row) => row.demoClassTaken ? 'Taken' : row.demoClassUsed ? 'Pending' : 'Not requested',
  },
];

const VisitorsPage = ({ search, visitors }) => {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return visitors;
    return visitors.filter((visitor) =>
      [visitor.name, visitor.email, visitor.phoneNumber].some((value) => value?.toLowerCase().includes(q))
    );
  }, [visitors, search]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <div className="admin-page-head__crumb">Overview / Visitors</div>
          <h1 className="admin-page-head__title">Visitors</h1>
          <p className="admin-page-head__subtitle">Visitor contact records from the backend.</p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card__toolbar">
          <span className="admin-table__muted">{filtered.length} visitors</span>
        </div>

        <DataTable
          columns={COLUMNS}
          rows={filtered}
          emptyMessage="No visitors match your search."
        />
      </div>
    </>
  );
};

export default VisitorsPage;
