import './StatusFilter.css';

const FILTER_OPTIONS = [
  { value: 'ALL', label: 'All Tasks' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
];

function StatusFilter({ selectedStatus, onChange }) {
  return (
    <div className="status-filter d-flex align-items-center gap-2">
      <label htmlFor="statusFilterSelect" className="status-filter-label mb-0">
        Filter:
      </label>
      <select
        id="statusFilterSelect"
        className="form-select form-select-sm status-filter-select"
        value={selectedStatus}
        onChange={(event) => onChange(event.target.value)}
      >
        {FILTER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default StatusFilter;
