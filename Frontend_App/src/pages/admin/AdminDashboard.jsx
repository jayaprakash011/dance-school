import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard({ user }) {
  const [stats, setStats] = useState({
    events: 0,
    classes: 0,
    instructors: 0,
    gallery: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [resE, resC, resI, resG] = await Promise.all([
          fetch('https://dance-school-oye7.onrender.com/api/events').then((r) => r.json()),
          fetch('https://dance-school-oye7.onrender.com/api/classes').then((r) => r.json()),
          fetch('https://dance-school-oye7.onrender.com/api/instructors').then((r) => r.json()),
          fetch('https://dance-school-oye7.onrender.com/api/gallery').then((r) => r.json()),
        ]);

        setStats({
          events: resE.count || (resE.data ? resE.data.length : 0),
          classes: resC.count || (resC.data ? resC.data.length : 0),
          instructors: resI.count || (resI.data ? resI.data.length : 0),
          gallery: resG.count || (resG.data ? resG.data.length : 0),
        });
      } catch (err) {
        console.error('Error loading dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  const adminModules = [
    { title: 'Events Management', icon: 'bi-calendar-event', link: '/admin/events', color: 'bg-primary', count: stats.events, desc: 'Add, edit, or delete upcoming dance competitions & shows.' },
    { title: 'Classes Management', icon: 'bi-journal-bookmark-fill', link: '/admin/classes', color: 'bg-warning text-dark', count: stats.classes, desc: 'Manage dance programs, pricing, duration & age groups.' },
    { title: 'Instructors Management', icon: 'bi-person-badge-fill', link: '/admin/instructors', color: 'bg-success', count: stats.instructors, desc: 'Add or edit faculty profiles, designations & social links.' },
    { title: 'Gallery Management', icon: 'bi-images', link: '/admin/gallery', color: 'bg-danger', count: stats.gallery, desc: 'Upload studio photos, videos, and manage albums.' },
    { title: 'Homepage Content', icon: 'bi-house-gear-fill', link: '/admin/homepage', color: 'bg-info text-dark', desc: 'Edit Hero Title, Subtitle, CTA buttons, and background banner.' },
    { title: 'About Page Management', icon: 'bi-info-circle-fill', link: '/admin/about', color: 'bg-purple text-white', desc: 'Update studio vision, mission, legacy, and statistics.' },
    { title: 'Contact Management', icon: 'bi-geo-alt-fill', link: '/admin/contact', color: 'bg-secondary', desc: 'Update phone number, studio address, email & social links.' },
    { title: 'Weekly Schedule', icon: 'bi-clock-history', link: '/admin/schedule', color: 'bg-dark', desc: 'Add or modify weekly dance class time slots & trainers.' },
  ];

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="bg-dark text-white p-4 p-md-5 rounded-4 shadow-sm mb-5 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 border border-secondary border-opacity-25">
        <div>
          <span className="badge bg-danger px-3 py-2 rounded-pill fw-bold mb-2">
            🛡️ Admin Control Panel
          </span>
          <h1 className="fw-bold mb-1">Welcome back, {user?.name || 'Admin'}!</h1>
          <p className="text-white-50 mb-0">Manage all website content dynamically without writing code.</p>
        </div>
        <div>
          <Link to="/" className="btn btn-outline-warning rounded-pill px-4 fw-semibold">
            <i className="bi bi-eye me-1"></i> View Live Site
          </Link>
        </div>
      </div>

      {/* Overview Cards Grid */}
      <h3 className="fw-bold mb-4">Content Management Modules</h3>
      <div className="row g-4">
        {adminModules.map((mod, idx) => (
          <div className="col-md-6 col-lg-3" key={idx}>
            <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-top">
              <div className="card-body p-4 d-flex flex-column">
                <div className={`d-inline-flex align-items-center justify-content-center ${mod.color} p-3 rounded-4 mb-3`} style={{ width: '54px', height: '54px' }}>
                  <i className={`bi ${mod.icon} fs-3`}></i>
                </div>
                <h5 className="fw-bold text-dark mb-2">{mod.title}</h5>
                <p className="text-muted small mb-3 flex-grow-1">{mod.desc}</p>
                {mod.count !== undefined && (
                  <div className="mb-3">
                    <span className="badge bg-light text-dark border px-3 py-1 rounded-pill small">
                      Total items: <strong>{loading ? '...' : mod.count}</strong>
                    </span>
                  </div>
                )}
                <Link to={mod.link} className="btn btn-outline-dark btn-sm rounded-pill fw-semibold mt-auto w-100">
                  Manage Module <i className="bi bi-arrow-right ms-1"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
