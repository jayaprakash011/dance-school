import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Toast from '../../components/Toast';

export default function AdminContact({ user }) {
  const [form, setForm] = useState({
    phone: '+91 98765 43210',
    email: 'contact@djdclub.com',
    address: '123 Dance Avenue, Performing Arts District, Metro City, 110001',
    googleMapsUrl: 'https://maps.google.com',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  });

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetch('https://dance-school-oye7.onrender.com/api/contact')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setForm({
            phone: data.data.phone || '',
            email: data.data.email || '',
            address: data.data.address || '',
            googleMapsUrl: data.data.googleMapsUrl || '',
            instagram: data.data.socialLinks?.instagram || '',
            facebook: data.data.socialLinks?.facebook || '',
            youtube: data.data.socialLinks?.youtube || '',
          });
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const token = localStorage.getItem('djd_token');

    const payload = {
      phone: form.phone,
      email: form.email,
      address: form.address,
      googleMapsUrl: form.googleMapsUrl,
      socialLinks: {
        instagram: form.instagram,
        facebook: form.facebook,
        youtube: form.youtube,
      },
    };

    try {
      const res = await fetch('https://dance-school-oye7.onrender.com/api/contact', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Contact details updated!' });
      } else {
        setToast({ type: 'danger', message: data.message || 'Update failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving contact details.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="container py-5">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link to="/admin" className="text-decoration-none small text-muted">
            &larr; Back to Dashboard
          </Link>
          <h2 className="fw-bold mb-0">Contact Details Management</h2>
        </div>
        <Link to="/contact" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Preview Contact Page
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <h4 className="fw-bold mb-4">✏️ Edit Phone, Email &amp; Social Links</h4>
        {loading ? (
          <div className="py-4 text-center">
            <span className="spinner-border text-primary"></span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Studio Physical Address</label>
                <textarea
                  className="form-control"
                  rows="2"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                ></textarea>
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Google Maps Embed Link</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.googleMapsUrl}
                  onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">Instagram URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.instagram}
                  onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">Facebook URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.facebook}
                  onChange={(e) => setForm({ ...form, facebook: e.target.value })}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">YouTube URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.youtube}
                  onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold" disabled={isSaving}>
                {isSaving ? <span className="spinner-border spinner-border-sm me-2"></span> : 'Save Contact Details'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
