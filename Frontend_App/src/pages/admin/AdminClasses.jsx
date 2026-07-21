import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ConfirmModal from '../../components/ConfirmModal';
import Toast from '../../components/Toast';

export default function AdminClasses({ user }) {
  const [searchParams] = useSearchParams();
  const editIdParam = searchParams.get('edit');

  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    _id: '',
    title: '',
    category: 'Hip-Hop',
    instructor: '',
    style: 'Street & Beats',
    duration: '60 mins',
    ageGroup: 'All Ages',
    schedule: 'Mon & Wed 5:00 PM',
    fee: 1500,
    description: '',
    image: '/sty1.png',
  });

  const [isEditing, setIsEditing] = useState(false);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/classes');
      const data = await res.json();
      if (data.success) {
        setClasses(data.data || []);
        if (editIdParam) {
          const found = data.data.find((c) => c._id === editIdParam);
          if (found) startEdit(found);
        }
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Failed to fetch dance classes.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, [editIdParam]);

  const resetForm = () => {
    setForm({
      _id: '',
      title: '',
      category: 'Hip-Hop',
      instructor: '',
      style: 'Street & Beats',
      duration: '60 mins',
      ageGroup: 'All Ages',
      schedule: 'Mon & Wed 5:00 PM',
      fee: 1500,
      description: '',
      image: '/sty1.png',
    });
    setIsEditing(false);
  };

  const startEdit = (item) => {
    setForm({
      _id: item._id,
      title: item.title || '',
      category: item.category || item.style || 'Hip-Hop',
      instructor: item.instructor || '',
      style: item.style || 'General',
      duration: item.duration || '60 mins',
      ageGroup: item.ageGroup || 'All Ages',
      schedule: item.schedule || '',
      fee: item.fee || item.price || 1500,
      description: item.description || '',
      image: item.image || '/sty1.png',
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.instructor || !form.schedule) {
      setToast({ type: 'danger', message: 'Please fill in Class Name, Trainer, and Schedule.' });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('djd_token');

    try {
      const url = isEditing
        ? `https://dance-school-oye7.onrender.com/api/classes/${form._id}`
        : 'https://dance-school-oye7.onrender.com/api/classes';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...form, fee: Number(form.fee) }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: isEditing ? 'Class updated successfully!' : 'Dance class added successfully!' });
        resetForm();
        fetchClasses();
      } else {
        setToast({ type: 'danger', message: data.message || 'Operation failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving class.' });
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
      const res = await fetch(`https://dance-school-oye7.onrender.com/api/classes/${deleteModal.item._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Dance class deleted successfully.' });
        fetchClasses();
      } else {
        setToast({ type: 'danger', message: data.message || 'Could not delete class.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error deleting class.' });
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
        title="Delete Dance Class"
        message={`Are you sure you want to delete class "${deleteModal.item?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ isOpen: false, item: null })}
        isLoading={isDeleting}
      />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link to="/admin" className="text-decoration-none small text-muted">
            &larr; Back to Dashboard
          </Link>
          <h2 className="fw-bold mb-0">Classes Management</h2>
        </div>
        <Link to="/classes" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Public Classes Page
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
        <h4 className="fw-bold mb-3">{isEditing ? '✏️ Edit Dance Class' : '➕ Add Dance Class'}</h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Class Name *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Urban Hip-Hop Masterclass"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Category</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="Hip-Hop">Hip-Hop</option>
                <option value="Contemporary">Contemporary</option>
                <option value="Classical">Classical</option>
                <option value="Freestyle">Freestyle</option>
                <option value="Jazz & Salsa">Jazz &amp; Salsa</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Price / Monthly Fee (₹) *</label>
              <input
                type="number"
                className="form-control"
                placeholder="1500"
                value={form.fee}
                onChange={(e) => setForm({ ...form, fee: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Trainer / Instructor *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Rahul Kumar"
                value={form.instructor}
                onChange={(e) => setForm({ ...form, instructor: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Schedule *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Mon & Wed 5:00 PM"
                value={form.schedule}
                onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                required
              />
            </div>

            <div className="col-md-2">
              <label className="form-label fw-semibold">Duration</label>
              <input
                type="text"
                className="form-control"
                placeholder="60 mins"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>

            <div className="col-md-2">
              <label className="form-label fw-semibold">Age Group</label>
              <input
                type="text"
                className="form-control"
                placeholder="12+ Years"
                value={form.ageGroup}
                onChange={(e) => setForm({ ...form, ageGroup: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Class Image URL</label>
              <input
                type="text"
                className="form-control"
                placeholder="/sty1.png or https://..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Short Description</label>
              <input
                type="text"
                className="form-control"
                placeholder="Overview of dance techniques covered..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary rounded-pill px-4 fw-semibold" disabled={isSaving}>
              {isSaving ? <span className="spinner-border spinner-border-sm me-1"></span> : isEditing ? 'Update Class' : 'Add Class'}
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
        <div className="card-header bg-dark text-white p-3 fw-bold">All Classes List ({classes.length})</div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Class Title</th>
                <th>Category</th>
                <th>Instructor</th>
                <th>Schedule</th>
                <th>Price</th>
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
              ) : classes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    No classes added yet.
                  </td>
                </tr>
              ) : (
                classes.map((cls) => (
                  <tr key={cls._id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={cls.image || '/sty1.png'} alt="" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '8px' }} />
                        <strong>{cls.title}</strong>
                      </div>
                    </td>
                    <td><span className="badge bg-primary bg-opacity-10 text-primary">{cls.category || cls.style}</span></td>
                    <td>{cls.instructor}</td>
                    <td>{cls.schedule}</td>
                    <td className="fw-bold text-success">₹{cls.fee || cls.price}</td>
                    <td className="text-end">
                      <button onClick={() => startEdit(cls)} className="btn btn-outline-warning btn-sm rounded-circle me-1" title="Edit">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button onClick={() => confirmDelete(cls)} className="btn btn-outline-danger btn-sm rounded-circle" title="Delete">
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
