import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ConfirmModal from '../../components/ConfirmModal';
import Toast from '../../components/Toast';

export default function AdminEvents({ user }) {
  const [searchParams] = useSearchParams();
  const editIdParam = searchParams.get('edit');

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    _id: '',
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    image: '/sty1.png',
    category: 'Competition',
    registrationLink: '/sign',
    status: 'Upcoming',
  });

  const [isEditing, setIsEditing] = useState(false);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/events');
      const data = await res.json();
      if (data.success) {
        setEvents(data.data || []);
        if (editIdParam) {
          const found = data.data.find((e) => e._id === editIdParam);
          if (found) startEdit(found);
        }
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Failed to fetch events.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [editIdParam]);

  const resetForm = () => {
    setForm({
      _id: '',
      title: '',
      description: '',
      date: '',
      time: '',
      venue: '',
      image: '/sty1.png',
      category: 'Competition',
      registrationLink: '/sign',
      status: 'Upcoming',
    });
    setIsEditing(false);
  };

  const startEdit = (item) => {
    setForm({
      _id: item._id,
      title: item.title || '',
      description: item.description || '',
      date: item.date || '',
      time: item.time || '',
      venue: item.venue || '',
      image: item.image || '/sty1.png',
      category: item.category || 'Competition',
      registrationLink: item.registrationLink || '/sign',
      status: item.status || 'Upcoming',
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.venue) {
      setToast({ type: 'danger', message: 'Please fill in Event Title, Date, and Venue.' });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('djd_token');

    try {
      const url = isEditing
        ? `https://dance-school-oye7.onrender.com/api/events/${form._id}`
        : 'https://dance-school-oye7.onrender.com/api/events';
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
        setToast({ type: 'success', message: isEditing ? 'Event updated successfully!' : 'Event created successfully!' });
        resetForm();
        fetchEvents();
      } else {
        setToast({ type: 'danger', message: data.message || 'Operation failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving event.' });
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
      const res = await fetch(`https://dance-school-oye7.onrender.com/api/events/${deleteModal.item._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Event deleted successfully.' });
        fetchEvents();
      } else {
        setToast({ type: 'danger', message: data.message || 'Could not delete event.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error deleting event.' });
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
        title="Delete Event"
        message={`Are you sure you want to delete "${deleteModal.item?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ isOpen: false, item: null })}
        isLoading={isDeleting}
      />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link to="/admin" className="text-decoration-none small text-muted">
            &larr; Back to Dashboard
          </Link>
          <h2 className="fw-bold mb-0">Events Management</h2>
        </div>
        <Link to="/events" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Public Events Page
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
        <h4 className="fw-bold mb-3">{isEditing ? '✏️ Edit Event' : '➕ Add New Event'}</h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Event Name *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Annual DJD Street Battle 2026"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Category</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="Competition">Competition</option>
                <option value="Showcase">Showcase</option>
                <option value="Workshop">Workshop</option>
                <option value="Fest">Fest</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Status</label>
              <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="Upcoming">Upcoming</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Date *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. August 15, 2026"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Time *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 4:00 PM Onwards"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Venue *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. DJD Arena Main Stage"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Banner Image URL</label>
              <input
                type="text"
                className="form-control"
                placeholder="/sty1.png or https://..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Registration Link</label>
              <input
                type="text"
                className="form-control"
                placeholder="/sign or https://..."
                value={form.registrationLink}
                onChange={(e) => setForm({ ...form, registrationLink: e.target.value })}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Description</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Details about the event, cash prizes, rules..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              ></textarea>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary rounded-pill px-4 fw-semibold" disabled={isSaving}>
              {isSaving ? <span className="spinner-border spinner-border-sm me-1"></span> : isEditing ? 'Update Event' : 'Add Event'}
            </button>
            {isEditing && (
              <button type="button" className="btn btn-light rounded-pill px-4" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table List */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        <div className="card-header bg-dark text-white p-3 fw-bold">All Events List ({events.length})</div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Date &amp; Time</th>
                <th>Venue</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    <span className="spinner-border spinner-border-sm me-2"></span> Loading...
                  </td>
                </tr>
              ) : events.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    No events added yet. Use the form above to add an event.
                  </td>
                </tr>
              ) : (
                events.map((evt) => (
                  <tr key={evt._id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={evt.image || '/sty1.png'} alt="" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '8px' }} />
                        <strong>{evt.title}</strong>
                      </div>
                    </td>
                    <td><span className="badge bg-light text-dark border">{evt.category}</span></td>
                    <td>{evt.date} ({evt.time})</td>
                    <td>{evt.venue}</td>
                    <td><span className={`badge ${evt.status === 'Completed' ? 'bg-secondary' : 'bg-success'}`}>{evt.status}</span></td>
                    <td className="text-end">
                      <button onClick={() => startEdit(evt)} className="btn btn-outline-warning btn-sm rounded-circle me-1" title="Edit">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button onClick={() => confirmDelete(evt)} className="btn btn-outline-danger btn-sm rounded-circle" title="Delete">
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
