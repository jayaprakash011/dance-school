import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Gallery({ user }) {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlbum, setSelectedAlbum] = useState('All');

  const isAdmin = user && user.role === 'Admin';

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/gallery');
      const data = await res.json();
      if (data.success) {
        setGallery(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const albums = ['All', ...new Set(gallery.map((g) => g.album).filter(Boolean))];

  const filteredItems = selectedAlbum === 'All'
    ? gallery
    : gallery.filter((g) => g.album === selectedAlbum);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container py-3">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
            📸 Studio Memories &amp; Moments
          </span>
          <h1 className="display-4 fw-bold">Life at DJD Club</h1>
          <p className="lead text-white-50 mb-0">
            Sneak peek into our energetic studio practice, battles, and live stage performances.
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/gallery" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-images me-2"></i> Manage Gallery &amp; Uploads
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-5">
        {/* Album Filters */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {albums.map((alb, idx) => (
            <button
              key={idx}
              className={`btn rounded-pill px-4 fw-semibold ${selectedAlbum === alb ? 'btn-warning text-dark fw-bold' : 'btn-outline-secondary'}`}
              onClick={() => setSelectedAlbum(alb)}
            >
              {alb}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Loading gallery media...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No media found in this album.</h4>
          </div>
        ) : (
          <div className="row g-4">
            {filteredItems.map((item) => (
              <div className="col-md-4" key={item._id || item.id}>
                <div className="card border-0 shadow-sm overflow-hidden rounded-4 position-relative hover-top h-100">
                  {item.mediaType === 'video' ? (
                    <div className="ratio ratio-16x9 bg-black">
                      <video src={item.url} controls style={{ width: '100%', height: '280px', objectFit: 'cover' }} />
                    </div>
                  ) : (
                    <img
                      src={item.url || item.src || '/sty1.png'}
                      className="card-img-top"
                      alt={item.title}
                      style={{ height: '280px', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = '/sty1.png'; }}
                    />
                  )}
                  <div className="card-body bg-white text-center p-3">
                    <span className="badge bg-secondary mb-2">{item.tag || item.album || 'Gallery'}</span>
                    <h5 className="card-title fw-bold text-dark mb-0">{item.title}</h5>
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
