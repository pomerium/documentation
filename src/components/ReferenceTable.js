import React, {useMemo, useState} from 'react';

import data from '../../content/docs/reference/reference.json';
import styles from './ReferenceTable.module.css';

function filterHidden(item) {
  return !item.enterpriseOnly;
}

const COLUMNS = [
  {key: 'title', label: 'Name'},
  {key: 'description', label: 'Description'},
  {key: 'type', label: 'Type'},
];

const PAGE_SIZES = [10, 25, 50, 0];

export default function ReferenceTable() {
  const [query, setQuery] = useState('');
  const [sortField, setSortField] = useState('title');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(25);

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = Object.values(data)
      .filter(filterHidden)
      .filter((row) => {
        if (!q) return true;
        return (
          (row.title || '').toLowerCase().includes(q) ||
          (row.description || '').toLowerCase().includes(q) ||
          (row.type || '').toLowerCase().includes(q)
        );
      });
    return filtered.sort((a, b) => {
      const av = (a[sortField] || '').toLowerCase();
      const bv = (b[sortField] || '').toLowerCase();
      const cmp = av.localeCompare(bv);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [query, sortField, sortDir]);

  const totalPages =
    pageSize === 0 ? 1 : Math.max(1, Math.ceil(visibleRows.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const pageRows =
    pageSize === 0
      ? visibleRows
      : visibleRows.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(0);
  };

  return (
    <div className={styles.wrapper} data-reference-table>
      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.search}
          aria-label="Filter configuration settings"
          placeholder="Filter settings by name, description, or type..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
        />
        <span className={styles.count}>
          {visibleRows.length} setting{visibleRows.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COLUMNS.map((col) => {
                const active = sortField === col.key;
                const indicator = active
                  ? sortDir === 'asc'
                    ? ' ▲'
                    : ' ▼'
                  : '';
                return (
                  <th
                    key={col.key}
                    aria-sort={
                      active
                        ? sortDir === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                    }>
                    <button
                      type="button"
                      className={styles.sortButton}
                      onClick={() => toggleSort(col.key)}>
                      {col.label}
                      {indicator}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.id || row.path}>
                <td>
                  <a href={`/docs/reference${row.path}`}>{row.title}</a>
                </td>
                <td>{row.description || ''}</td>
                <td>{row.type || ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <label className={styles.pageControls}>
          <span>Rows per page:</span>
          <select
            className={styles.pageSizeSelect}
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(0);
            }}>
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size === 0 ? 'All' : size}
              </option>
            ))}
          </select>
        </label>

        {pageSize > 0 && (
          <div className={styles.pageControls}>
            <button
              type="button"
              className={styles.pageButton}
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}>
              Previous
            </button>
            <span>
              Page {safePage + 1} of {totalPages}
            </span>
            <button
              type="button"
              className={styles.pageButton}
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
