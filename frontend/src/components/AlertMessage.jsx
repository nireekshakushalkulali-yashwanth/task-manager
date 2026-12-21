function AlertMessage({ alert, onClose }) {
  if (!alert) {
    return null;
  }

  const alertClass = alert.type === 'success' ? 'alert-success' : 'alert-danger';

  return (
    <div
      className={`alert ${alertClass} alert-dismissible fade show shadow-sm`}
      role="alert"
    >
      <span>{alert.message}</span>
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={onClose}
      />
    </div>
  );
}

export default AlertMessage;
