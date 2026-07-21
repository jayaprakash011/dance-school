import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home({ user }) {
  const [homepage, setHomepage] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);

  const isAdmin = user && user.role === 'Admin';

  useEffect(() => {
    // Fetch homepage dynamic content
    fetch('https://dance-school-oye7.onrender.com/api/homepage')
      .then((res) => res.json())
      .then((data) => { if (data.success) setHomepage(data.data); })
      .catch((err) => console.error(err));

    // Fetch schedule
    fetch('https://dance-school-oye7.onrender.com/api/schedule')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) setSchedule(data.data);
        else {
          setSchedule([
            { day: 'Monday', style: 'Hip-Hop', time: '5:00 PM - 7:00 PM', instructor: 'Rahul Kumar' },
            { day: 'Wednesday', style: 'Contemporary', time: '6:00 PM - 8:00 PM', instructor: 'Vikram Singh' },
            { day: 'Friday', style: 'Classical', time: '4:00 PM - 6:00 PM', instructor: 'Anjali Sharma' },
            { day: 'Sunday', style: 'Freestyle', time: '10:00 AM - 12:00 PM', instructor: 'Special Guest' }
          ]);
        }
      })
      .catch(() => { });

    // Fetch gallery images
    fetch('https://dance-school-oye7.onrender.com/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) setGalleryImages(data.data.slice(0, 3));
        else {
          setGalleryImages([
            { url: '/sty1.png', title: 'Hip Hop Vibes', tag: 'Street & Beats' },
            { url: '/sty2.webp', title: 'Contemporary Expression', tag: 'Grace & Flow' },
            { url: '/sty3.webp', title: 'Stage Performance', tag: 'Live Energy' }
          ]);
        }
      })
      .catch(() => { });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5 position-relative overflow-hidden">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
                {homepage?.heroBadge || '🔥 Join the Elite Dance Community'}
              </span>
              <h1 className="display-4 fw-bold mb-3">
                {homepage?.heroTitle ? homepage.heroTitle : <>Dance With <span className="text-warning">Passion &amp; Flair</span></>}
              </h1>
              <p className="lead text-white-50 mb-4">
                {homepage?.heroSubtitle || 'Welcome to DJD Club. Master Hip-Hop, Classical, Contemporary, and Freestyle from certified, award-winning instructors.'}
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to={homepage?.heroButtonLink || '/sign'} className="btn btn-warning btn-lg fw-bold px-4 rounded-pill shadow-lg">
                  {homepage?.heroButtonText || 'Join Now'}
                </Link>
                <Link to={homepage?.heroSecondaryButtonLink || '/about'} className="btn btn-outline-light btn-lg fw-semibold px-4 rounded-pill">
                  {homepage?.heroSecondaryButtonText || 'Explore Club'}
                </Link>

                {isAdmin && (
                  <Link to="/admin/homepage" className="btn btn-danger btn-lg fw-bold px-4 rounded-pill shadow">
                    <i className="bi bi-pencil-square me-1"></i> Edit Hero Content
                  </Link>
                )}
              </div>
            </div>

            <div className="col-lg-6 text-center">
              <div className="position-relative d-inline-block">
                <img
                  src={homepage?.heroBgImage || '/dance.png'}
                  className="img-fluid rounded-4 shadow-lg border border-secondary border-opacity-25"
                  alt="Dance Main"
                  style={{ maxHeight: '420px', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = '/dance.png'; }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose DJD Club?</h2>
          <p className="text-muted">Transform your movement and unleash your inner artist with our top-tier academy features.</p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 p-3 hover-top transition">
              <div className="card-body text-center">
                <div className="bg-warning bg-opacity-10 text-warning rounded-circle p-3 d-inline-flex mb-3 fs-2">
                  🏆
                </div>
                <h4 className="fw-bold">Professional Trainers</h4>
                <p className="text-muted mb-0">
                  Learn from acclaimed dancers with years of industry and stage performance experience.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 p-3 hover-top transition">
              <div className="card-body text-center">
                <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3 d-inline-flex mb-3 fs-2">
                  ✨
                </div>
                <h4 className="fw-bold">Competitions &amp; Events</h4>
                <p className="text-muted mb-0">
                  Participate in regional &amp; national dance battles, showcases, and stage choreography contests.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 p-3 hover-top transition">
              <div className="card-body text-center">
                <div className="bg-success bg-opacity-10 text-success rounded-circle p-3 d-inline-flex mb-3 fs-2">
                  🎧
                </div>
                <h4 className="fw-bold">Modern Studio</h4>
                <p className="text-muted mb-0">
                  Train in spacious, climate-controlled studios equipped with acoustic high-fidelity sound systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Schedule Section */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Weekly Classes Schedule</h2>
            <p className="text-muted">Find the session that matches your rhythm and level.</p>
          </div>

          <div className="table-responsive rounded-3 shadow-sm bg-white">
            <table className="table table-hover align-middle mb-0 text-center">
              <thead className="table-dark">
                <tr>
                  <th className="py-3">Day</th>
                  <th className="py-3">Dance Style</th>
                  <th className="py-3">Time</th>
                  <th className="py-3">Instructor</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((item, index) => (
                  <tr key={index}>
                    <td className="fw-bold text-dark">{item.day}</td>
                    <td>
                      <span className="badge bg-primary px-3 py-2 rounded-pill fs-6 fw-normal">
                        {item.style}
                      </span>
                    </td>
                    <td className="text-muted">{item.time}</td>
                    <td className="fw-semibold text-secondary">{item.instructor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Life at DJD Club</h2>
          <p className="text-muted">Sneak peek into our energetic studio practice and live performances.</p>
        </div>

        <div className="row g-4">
          {galleryImages.map((img, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card border-0 shadow-sm overflow-hidden rounded-3 position-relative">
                <img
                  src={img.url || img.src || '/sty1.png'}
                  className="card-img-top"
                  alt={img.title}
                  style={{ height: '280px', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = '/sty1.png'; }}
                />
                <div className="card-body bg-white text-center">
                  <span className="badge bg-secondary mb-2">{img.tag || img.album || 'Gallery'}</span>
                  <h5 className="card-title fw-bold text-dark">{img.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container py-3">
          <h2 className="fw-bold mb-3">Ready to Start Your Dance Journey?</h2>
          <p className="lead text-white-75 mb-4">
            Become an official member of DJD Club today and transform your passion into stage-worthy performance.
          </p>
          <Link to="/sign" className="btn btn-light btn-lg fw-bold px-5 rounded-pill shadow text-primary">
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
}
