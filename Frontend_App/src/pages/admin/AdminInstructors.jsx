import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ConfirmModal from '../../components/ConfirmModal';
import Toast from '../../components/Toast';

export default function AdminInstructors({ user }) {
  const [searchParams] = useSearchParams();
  const editIdParam = searchParams.get('edit');

  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    _id: '',
    name: '',
    photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400',
    experience: '5+ Years',
    designation: 'Master Choreographer',
    specialization: 'Hip-Hop & Urban',
    biography: '',
    instagram: '',
    facebook: '',
    youtube: '',
  });

  const [isEditing, setIsEditing] = useState(false);

  const fetchInstructors = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/instructors');
      const data = await res.json();
      if (data.success) {
        setInstructors(data.data || []);
        if (editIdParam) {
          const found = data.data.find((i) => i._id === editIdParam);
          if (found) startEdit(found);
        }
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Failed to fetch instructors.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, [editIdParam]);

  const resetForm = () => {
    setForm({
      _id: '',
      name: '',
      photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400',
      experience: '5+ Years',
      designation: 'Master Choreographer',
      specialization: 'Hip-Hop & Urban',
      biography: '',
      instagram: '',
      facebook: '',
      youtube: '',
    });
    setIsEditing(false);
  };

  const startEdit = (item) => {
    setForm({
      _id: item._id,
      name: item.name || '',
      photo: item.photo || item.img || '',
      experience: item.experience || '5+ Years',
      designation: item.designation || item.role || '',
      specialization: item.specialization || '',
      biography: item.biography || item.bio || '',
      instagram: item.socialLinks?.instagram || '',
      facebook: item.socialLinks?.facebook || '',
      youtube: item.socialLinks?.youtube || '',
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.designation) {
      setToast({ type: 'danger', message: 'Please fill in Name and Designation.' });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('djd_token');

    const payload = {
      name: form.name,
      photo: form.photo,
      experience: form.experience,
      designation: form.designation,
      specialization: form.specialization,
      biography: form.biography,
      socialLinks: {
        instagram: form.instagram,
        facebook: form.facebook,
        youtube: form.youtube,
      },
    };

    try {
      const url = isEditing
        ? `https://dance-school-oye7.onrender.com/api/instructors/${form._id}`
        : 'https://dance-school-oye7.onrender.com/api/instructors';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: isEditing ? 'Instructor updated!' : 'Instructor added!' });
        resetForm();
        fetchInstructors();
      } else {
        setToast({ type: 'danger', message: data.message || 'Operation failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving instructor.' });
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
      const res = await fetch(`https://dance-school-oye7.onrender.com/api/instructors/${deleteModal.item._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Instructor deleted successfully.' });
        fetchInstructors();
      } else {
        setToast({ type: 'danger', message: data.message || 'Could not delete instructor.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error deleting instructor.' });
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
        title="Delete Instructor"
        message={`Are you sure you want to delete instructor "${deleteModal.item?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ isOpen: false, item: null })}
        isLoading={isDeleting}
      />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link to="/admin" className="text-decoration-none small text-muted">
            &larr; Back to Dashboard
          </Link>
          <h2 className="fw-bold mb-0">Instructor Management</h2>
        </div>
        <Link to="/instructors" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Public Instructors Page
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
        <h4 className="fw-bold mb-3">{isEditing ? '✏️ Edit Instructor' : '➕ Add Instructor'}</h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Instructor Name *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Rahul Kumar"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Designation / Role *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Head Hip-Hop Choreographer"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Experience</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 8+ Years"
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Specialization</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Urban Street Dance & Locking"
                value={form.specialization}
                onChange={(e) => setForm({ ...form, specialization: e.target.value })}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Photo Image URL</label>
              <input
                type="text"
                className="form-control"
                placeholder="https://..."
                value={form.photo}
                onChange={(e) => setForm({ ...form, photo: e.target.value })}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Instagram Link</label>
              <input
                type="text"
                className="form-control"
                placeholder="https://instagram.com/..."
                value={form.instagram}
                onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Facebook Link</label>
              <input
                type="text"
                className="form-control"
                placeholder="https://facebook.com/..."
                value={form.facebook}
                onChange={(e) => setForm({ ...form, facebook: e.target.value })}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">YouTube Link</label>
              <input
                type="text"
                className="form-control"
                placeholder="https://youtube.com/..."
                value={form.youtube}
                onChange={(e) => setForm({ ...form, youtube: e.target.value })}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Biography</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Achievements, background, awards..."
                value={form.biography}
                onChange={(e) => setForm({ ...form, biography: e.target.value })}
              ></textarea>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary rounded-pill px-4 fw-semibold" disabled={isSaving}>
              {isSaving ? <span className="spinner-border spinner-border-sm me-1"></span> : isEditing ? 'Update Instructor' : 'Add Instructor'}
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
        <div className="card-header bg-dark text-white p-3 fw-bold">All Instructors ({instructors.length})</div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Instructor</th>
                <th>Designation</th>
                <th>Specialization</th>
                <th>Experience</th>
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
              ) : instructors.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">
                    No instructors added yet.
                  </td>
                </tr>
              ) : (
                instructors.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={item.photo || item.img} alt="" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }} />
                        <strong>{item.name}</strong>
                      </div>
                    </td>
                    <td>{item.designation || item.role}</td>
                    <td>{item.specialization}</td>
                    <td><span className="badge bg-light text-dark border">{item.experience}</span></td>
                    <td className="text-end">
                      <button onClick={() => startEdit(item)} className="btn btn-outline-warning btn-sm rounded-circle me-1" title="Edit">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button onClick={() => confirmDelete(item)} className="btn btn-outline-danger btn-sm rounded-circle" title="Delete">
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
