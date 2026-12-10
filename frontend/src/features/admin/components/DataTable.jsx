import React from 'react';

/**
 * Generic table.
 *
 * columns: [{ key, label, render?(row) }]
 * rows: array of plain objects, each needs a unique `id`.
 * renderActions(row): optional — rendered as the last, right-aligned column.
 * emptyMessage: shown when `rows` is empty (e.g. no search results).
 */
const DataTable = ({ columns, rows, renderActions, emptyMessage = 'Nothing to show yet.' }) => {
  if (rows.length === 0) {
    return <div className="admin-table__empty">{emptyMessage}</div>;
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {renderActions && <th style={{ textAlign: 'right' }}>Action</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
              ))}
              {renderActions && (
                <td style={{ textAlign: 'right' }}>{renderActions(row)}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
