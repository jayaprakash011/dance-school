import React from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
  const termsList = [
    {
      icon: '👤',
      title: 'Membership',
      badge: 'Requirement',
      badgeBg: 'bg-primary',
      text: 'Members must provide authentic personal information during registration. Accounts and memberships are non-transferable.'
    },
    {
      icon: '📅',
      title: 'Attendance & Punctuality',
      badge: 'Guidelines',
      badgeBg: 'bg-success',
      text: 'Students are encouraged to attend classes regularly and arrive 10 minutes prior to session time out of respect for instructors and fellow dancers.'
    },
    {
      icon: '💳',
      title: 'Payments & Subscriptions',
      badge: 'Billing Policy',
      badgeBg: 'bg-warning text-dark',
      text: 'Session fees must be cleared prior to participating in classes. All fee payments are non-refundable unless officially approved by club management.'
    },
    {
      icon: '🛡️',
      title: 'Club Rules & Safety',
      badge: 'Code of Conduct',
      badgeBg: 'bg-danger',
      text: 'Members must maintain studio discipline, follow safety protocols, and maintain a respectful, inspiring learning environment for everyone.'
    }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container py-3">
          <h1 className="display-4 fw-bold">Terms &amp; Conditions</h1>
          <p className="lead text-white-75 mb-0">
            Please read these terms carefully before joining DJD Club.
          </p>
        </div>
      </section>

      {/* Cards Grid */}
      <div className="container my-5">
        <div className="row g-4">
          {termsList.map((item, idx) => (
            <div className="col-md-6" key={idx}>
              <div className="card shadow-sm border-0 h-100 p-4 rounded-4 bg-white">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="fs-1">{item.icon}</span>
                    <span className={`badge ${item.badgeBg} px-3 py-2 rounded-pill fw-medium`}>
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="fw-bold mb-2">{item.title}</h4>
                  <p className="text-muted mb-0">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Agreement Callout */}
        <div className="alert alert-info border-0 shadow-sm mt-5 p-4 rounded-4">
          <h5 className="fw-bold mb-2">📋 Acceptance of Terms</h5>
          <p className="mb-0 text-secondary">
            By accessing or using DJD Club services, you agree to comply with all club policies, studio safety guidelines, and any future amendments to these Terms &amp; Conditions.
          </p>
        </div>

        <div className="text-center mt-4">
          <Link to="/" className="btn btn-primary btn-lg rounded-pill px-5 fw-semibold shadow-sm">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
