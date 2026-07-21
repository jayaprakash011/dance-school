import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Classes({ user }) {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const isAdmin = user && user.role === 'Admin';

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/classes');
      const data = await res.json();
      if (data.success) {
        setClasses(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching classes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const categories = ['All', ...new Set(classes.map((c) => c.category || c.style).filter(Boolean))];

  const filteredClasses = selectedCategory === 'All'
    ? classes
    : classes.filter((c) => (c.category || c.style) === selectedCategory);

  return (
    <div>
      {/* Hero Header */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container py-3">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
            💃 Master Your Rhythm
          </span>
          <h1 className="display-4 fw-bold">Dance Classes</h1>
          <p className="lead text-white-75 mb-0">
            Explore our curated dance programs taught by master choreographers.
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/classes" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-gear-fill me-2"></i> Manage Dance Classes
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-5">
        {/* Category Filters */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`btn rounded-pill px-4 fw-semibold ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Loading dance classes...</p>
          </div>
        ) : filteredClasses.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No classes available for this category.</h4>
          </div>
        ) : (
          <div className="row g-4">
            {filteredClasses.map((item) => (
              <div className="col-md-6 col-lg-4" key={item._id || item.id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-top">
                  <div className="position-relative">
                    <img
                      src={item.image || '/sty1.png'}
                      className="card-img-top"
                      alt={item.title}
                      style={{ height: '240px', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = '/sty1.png'; }}
                    />
                    <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill fw-bold shadow">
                      ₹{item.fee || item.price || 1500} / mo
                    </span>
                    <span className="badge bg-dark text-white position-absolute bottom-0 start-0 m-3 px-3 py-2 rounded-pill small">
                      {item.category || item.style || 'Dance'}
                    </span>
                  </div>

                  <div className="card-body p-4 d-flex flex-column">
                    <h4 className="card-title fw-bold mb-2 text-dark">{item.title}</h4>
                    <p className="text-muted small mb-3 flex-grow-1">{item.description}</p>

                    <div className="border-top pt-3 text-secondary small vstack gap-2 mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-person-circle text-primary fs-6"></i>
                        <span>Trainer: <strong>{item.instructor}</strong></span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-clock text-warning fs-6"></i>
                        <span>Schedule: <strong>{item.schedule}</strong></span>
                      </div>
                      {item.duration && (
                        <div className="d-flex align-items-center gap-2">
                          <i className="bi bi-hourglass-split text-info fs-6"></i>
                          <span>Duration: {item.duration}</span>
                        </div>
                      )}
                      {item.ageGroup && (
                        <div className="d-flex align-items-center gap-2">
                          <i className="bi bi-people text-success fs-6"></i>
                          <span>Age Group: {item.ageGroup}</span>
                        </div>
                      )}
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <Link to="/sign" className="btn btn-primary rounded-pill px-4 w-100 fw-semibold">
                        Enroll Now
                      </Link>
                    </div>

                    {/* Admin Action Bar */}
                    {isAdmin && (
                      <div className="border-top pt-3 mt-3 d-flex justify-content-between">
                        <Link to={`/admin/classes?edit=${item._id}`} className="btn btn-outline-warning btn-sm rounded-pill px-3">
                          <i className="bi bi-pencil me-1"></i> Edit Class
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
