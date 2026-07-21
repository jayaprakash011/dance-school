import React from 'react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div
      className={`alert alert-${toast.type || 'info'} alert-dismissible fade show position-fixed bottom-0 end-0 m-4 shadow-lg border-0 rounded-3`}
      style={{ zIndex: 1080, minWidth: '300px', maxWidth: '450px' }}
      role="alert"
    >
      <div className="d-flex align-items-center gap-2">
        <span className="fs-5">
          {toast.type === 'success' ? '✅' : toast.type === 'danger' ? '❌' : 'ℹ️'}
        </span>
        <div>
          {toast.title && <strong className="d-block">{toast.title}</strong>}
          <span>{toast.message}</span>
        </div>
      </div>
      <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
    </div>
  );
}
