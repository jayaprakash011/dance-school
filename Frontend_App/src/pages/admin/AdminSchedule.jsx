import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ConfirmModal from '../../components/ConfirmModal';
import Toast from '../../components/Toast';

export default function AdminSchedule({ user }) {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    _id: '',
    day: 'Monday',
    style: 'Hip-Hop',
    time: '5:00 PM - 7:00 PM',
    instructor: 'Rahul Kumar',
  });

  const [isEditing, setIsEditing] = useState(false);

  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/schedule');
      const data = await res.json();
      if (data.success) {
        setSchedule(data.data || []);
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Failed to fetch schedule.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  const resetForm = () => {
    setForm({ _id: '', day: 'Monday', style: 'Hip-Hop', time: '5:00 PM - 7:00 PM', instructor: 'Rahul Kumar' });
    setIsEditing(false);
  };

  const startEdit = (item) => {
    setForm({
      _id: item._id,
      day: item.day || 'Monday',
      style: item.style || '',
      time: item.time || '',
      instructor: item.instructor || '',
    });
    setIsEditing(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.day || !form.style || !form.time || !form.instructor) {
      setToast({ type: 'danger', message: 'Please fill in all fields.' });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('djd_token');

    try {
      const url = isEditing
        ? `https://dance-school-oye7.onrender.com/api/schedule/${form._id}`
        : 'https://dance-school-oye7.onrender.com/api/schedule';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: isEditing ? 'Schedule updated!' : 'Schedule slot added!' });
        resetForm();
        fetchSchedule();
      } else {
        setToast({ type: 'danger', message: data.message || 'Operation failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving schedule.' });
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = (item) => {
    setDeleteModal({ isOpen: true, item });
  };

  const handleDelete = async () => {
    if (!deleteModal.item) return;
    setIsDeleting(true);
    const token = localStorage.getItem('djd_token');

    try {
      const res = await fetch(`https://dance-school-oye7.onrender.com/api/schedule/${deleteModal.item._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Schedule item deleted.' });
        fetchSchedule();
      } else {
        setToast({ type: 'danger', message: data.message || 'Could not delete item.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error deleting item.' });
    } finally {
      setIsDeleting(false);
      setDeleteModal({ isOpen: false, item: null });
    }
  };

  return (
    <div className="container py-5">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        title="Delete Schedule Slot"
        message={`Are you sure you want to delete slot for ${deleteModal.item?.day} (${deleteModal.item?.style})?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ isOpen: false, item: null })}
        isLoading={isDeleting}
      />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link to="/admin" className="text-decoration-none small text-muted">
            &larr; Back to Dashboard
          </Link>
          <h2 className="fw-bold mb-0">Weekly Schedule Management</h2>
        </div>
        <Link to="/schedule" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Public Schedule Page
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
        <h4 className="fw-bold mb-3">{isEditing ? '✏️ Edit Schedule Slot' : '➕ Add Schedule Slot'}</h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label fw-semibold">Day *</label>
              <select className="form-select" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Dance Style *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Hip-Hop"
                value={form.style}
                onChange={(e) => setForm({ ...form, style: e.target.value })}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Time Slot *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 5:00 PM - 7:00 PM"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Instructor *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Rahul Kumar"
                value={form.instructor}
                onChange={(e) => setForm({ ...form, instructor: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary rounded-pill px-4 fw-semibold" disabled={isSaving}>
              {isSaving ? <span className="spinner-border spinner-border-sm me-1"></span> : isEditing ? 'Update Slot' : 'Add Slot'}
            </button>
            {isEditing && (
              <button type="button" className="btn btn-light rounded-pill px-4" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        <div className="card-header bg-dark text-white p-3 fw-bold">Schedule Slots ({schedule.length})</div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Day</th>
                <th>Dance Style</th>
                <th>Timing</th>
                <th>Instructor</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    <span className="spinner-border spinner-border-sm me-2"></span> Loading...
                  </td>
                </tr>
              ) : schedule.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">
                    No schedule slots added yet.
                  </td>
                </tr>
              ) : (
                schedule.map((item) => (
                  <tr key={item._id}>
                    <td><strong>{item.day}</strong></td>
                    <td><span className="badge bg-primary px-3 py-1 rounded-pill">{item.style}</span></td>
                    <td>{item.time}</td>
                    <td>{item.instructor}</td>
                    <td className="text-end">
                      <button onClick={() => startEdit(item)} className="btn btn-outline-warning btn-sm rounded-circle me-1">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button onClick={() => confirmDelete(item)} className="btn btn-outline-danger btn-sm rounded-circle">
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
