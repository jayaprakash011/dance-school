import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ConfirmModal from '../../components/ConfirmModal';
import Toast from '../../components/Toast';

export default function AdminGallery({ user }) {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    mediaType: 'image',
    url: '/sty1.png',
    album: 'General Showcase',
    tag: 'Studio Life',
  });

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/gallery');
      const data = await res.json();
      if (data.success) {
        setGallery(data.data || []);
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Failed to fetch gallery media.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.url) {
      setToast({ type: 'danger', message: 'Please provide Media Title and URL.' });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('djd_token');

    try {
      const res = await fetch('https://dance-school-oye7.onrender.com/api/gallery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Media uploaded successfully!' });
        setForm({ title: '', mediaType: 'image', url: '/sty1.png', album: 'General Showcase', tag: 'Studio Life' });
        fetchGallery();
      } else {
        setToast({ type: 'danger', message: data.message || 'Failed to upload media.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error uploading media.' });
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
      const res = await fetch(`https://dance-school-oye7.onrender.com/api/gallery/${deleteModal.item._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Media item deleted.' });
        fetchGallery();
      } else {
        setToast({ type: 'danger', message: data.message || 'Could not delete media.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error deleting media.' });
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
        title="Delete Media Item"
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
          <h2 className="fw-bold mb-0">Gallery Management</h2>
        </div>
        <Link to="/gallery" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Public Gallery Page
        </Link>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
        <h4 className="fw-bold mb-3">➕ Add Media to Gallery</h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-5">
              <label className="form-label fw-semibold">Media Title *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Stage Performance Night"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-semibold">Media Type</label>
              <select className="form-select" value={form.mediaType} onChange={(e) => setForm({ ...form, mediaType: e.target.value })}>
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Album Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Showcase 2026"
                value={form.album}
                onChange={(e) => setForm({ ...form, album: e.target.value })}
              />
            </div>

            <div className="col-md-8">
              <label className="form-label fw-semibold">Media URL *</label>
              <input
                type="text"
                className="form-control"
                placeholder="/sty1.png or https://images.unsplash.com/..."
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Tag / Label</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Grace & Flow"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-4">
            <button type="submit" className="btn btn-primary rounded-pill px-4 fw-semibold" disabled={isSaving}>
              {isSaving ? <span className="spinner-border spinner-border-sm me-1"></span> : 'Add to Gallery'}
            </button>
          </div>
        </form>
      </div>

      {/* Grid Display with Delete Buttons */}
      <h4 className="fw-bold mb-3">All Gallery Media ({gallery.length})</h4>
      {loading ? (
        <div className="text-center py-4">
          <span className="spinner-border text-primary"></span>
        </div>
      ) : gallery.length === 0 ? (
        <div className="alert alert-light border text-center p-4">No gallery items uploaded yet.</div>
      ) : (
        <div className="row g-4">
          {gallery.map((item) => (
            <div className="col-md-4" key={item._id}>
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden position-relative">
                <img
                  src={item.url || item.src || '/sty1.png'}
                  alt={item.title}
                  style={{ height: '220px', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = '/sty1.png'; }}
                />
                <button
                  onClick={() => confirmDelete(item)}
                  className="btn btn-danger btn-sm rounded-circle position-absolute top-0 end-0 m-3 shadow"
                  title="Delete Media"
                >
                  <i className="bi bi-trash"></i>
                </button>
                <div className="card-body p-3 bg-white text-center">
                  <span className="badge bg-secondary mb-1">{item.album}</span>
                  <h6 className="fw-bold mb-0 text-dark">{item.title}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
