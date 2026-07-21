import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Toast from '../../components/Toast';

export default function AdminAbout({ user }) {
  const [form, setForm] = useState({
    aboutTitle: 'About DJD Club',
    subtitle: 'Inspiring dancers, building confidence, and creating unforgettable performances.',
    description: 'DJD Club is a passionate dance academy dedicated to nurturing artistic movement.',
    vision: 'To be recognized as a premier international dance institution.',
    mission: 'To inspire every student through dance by offering world-class training.',
    history: 'Established in 2016, DJD Club has trained over 500+ dancers.',
    image: '/dj.webp',
  });

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetch('https://dance-school-oye7.onrender.com/api/about')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setForm({
            aboutTitle: data.data.aboutTitle || '',
            subtitle: data.data.subtitle || '',
            description: data.data.description || '',
            vision: data.data.vision || '',
            mission: data.data.mission || '',
            history: data.data.history || '',
            image: data.data.image || '/dj.webp',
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
      const res = await fetch('https://dance-school-oye7.onrender.com/api/about', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ type: 'success', message: 'About page content updated!' });
      } else {
        setToast({ type: 'danger', message: data.message || 'Update failed.' });
      }
    } catch (err) {
      console.error(err);
      setToast({ type: 'danger', message: 'Network error saving About page.' });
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
          <h2 className="fw-bold mb-0">About Page Management</h2>
        </div>
        <Link to="/about" target="_blank" className="btn btn-outline-primary rounded-pill px-3">
          <i className="bi bi-eye me-1"></i> Preview About Page
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <h4 className="fw-bold mb-4">✏️ Edit About Us Details</h4>
        {loading ? (
          <div className="py-4 text-center">
            <span className="spinner-border text-primary"></span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">About Section Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.aboutTitle}
                  onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Subtitle Tagline</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Who We Are (Main Description)</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                ></textarea>
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Studio History &amp; Legacy</label>
                <textarea
                  className="form-control"
                  rows="2"
                  value={form.history}
                  onChange={(e) => setForm({ ...form, history: e.target.value })}
                ></textarea>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Our Mission</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.mission}
                  onChange={(e) => setForm({ ...form, mission: e.target.value })}
                ></textarea>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Our Vision</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.vision}
                  onChange={(e) => setForm({ ...form, vision: e.target.value })}
                ></textarea>
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">About Banner Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold" disabled={isSaving}>
                {isSaving ? <span className="spinner-border spinner-border-sm me-2"></span> : 'Save About Page Changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
