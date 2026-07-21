import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Toast from '../../components/Toast';

export default function AdminHomepage({ user }) {
  const [form, setForm] = useState({
    heroBadge: '🔥 Join the Elite Dance Community',
    heroTitle: 'Dance With Passion & Flair',
    heroSubtitle: 'Welcome to DJD Club. Master Hip-Hop, Classical, Contemporary, and Freestyle from certified, award-winning instructors.',
    heroButtonText: 'Join Now',
    heroButtonLink: '/sign',
    heroSecondaryButtonText: 'Explore Club',
    heroSecondaryButtonLink: '/about',
    heroBgImage: '/dance.png',
  });

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetch('https://dance-school-oye7.onrender.com/api/homepage')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setForm({
            heroBadge: data.data.heroBadge || '',
            heroTitle: data.data.heroTitle || '',
            heroSubtitle: data.data.heroSubtitle || '',
            heroButtonText: data.data.heroButtonText || '',
            heroButtonLink: data.data.heroButtonLink || '',
            heroSecondaryButtonText: data.data.heroSecondaryButtonText || '',
            heroSecondaryButtonLink: data.data.heroSecondaryButtonLink || '',
            heroBgImage: data.data.heroBgImage || '/dance.png',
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

    try {
      const res = await fetch('https://dance-school-oye7.onrender.com/api/homepage', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'Homepage content updated! Public site is updated instantly.' });
      } else {
        setToast({ type: 'danger', message: data.message || 'Update failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving homepage.' });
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
          <h2 className="fw-bold mb-0">Homepage Content Management</h2>
        </div>
        <Link to="/" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Preview Homepage
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <h4 className="fw-bold mb-4">✏️ Edit Hero &amp; Banner Section</h4>
        {loading ? (
          <div className="py-4 text-center">
            <span className="spinner-border text-primary"></span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Hero Badge Tagline</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroBadge}
                  onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Hero Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroTitle}
                  onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Hero Subtitle Paragraph</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.heroSubtitle}
                  onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
                ></textarea>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Primary Button Text</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroButtonText}
                  onChange={(e) => setForm({ ...form, heroButtonText: e.target.value })}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Primary Button Link</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroButtonLink}
                  onChange={(e) => setForm({ ...form, heroButtonLink: e.target.value })}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Secondary Button Text</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroSecondaryButtonText}
                  onChange={(e) => setForm({ ...form, heroSecondaryButtonText: e.target.value })}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Secondary Button Link</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroSecondaryButtonLink}
                  onChange={(e) => setForm({ ...form, heroSecondaryButtonLink: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Hero Main Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.heroBgImage}
                  onChange={(e) => setForm({ ...form, heroBgImage: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold" disabled={isSaving}>
                {isSaving ? <span className="spinner-border spinner-border-sm me-2"></span> : 'Save Homepage Changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
