import React from 'react';

export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel, isLoading }) {
  if (!isOpen) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1060 }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4">
          <div className="modal-header bg-danger text-white rounded-top-4">
            <h5 className="modal-title fw-bold">{title || 'Confirm Action'}</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onCancel} disabled={isLoading}></button>
          </div>
          <div className="modal-body p-4 text-secondary">
            <p className="mb-0 fs-6">{message || 'Are you sure you want to proceed? This action cannot be undone.'}</p>
          </div>
          <div className="modal-footer border-top-0 pt-0 pb-4 pe-4">
            <button type="button" className="btn btn-light rounded-pill px-4" onClick={onCancel} disabled={isLoading}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger rounded-pill px-4 fw-semibold" onClick={onConfirm} disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Processing...
                </>
              ) : (
                'Confirm & Delete'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
