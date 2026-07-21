import React from 'react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  const sections = [
    {
      title: '1. Information We Collect',
      text: 'DJD Club collects your name, email address, phone number, and account details when you register for classes, subscribe to updates, or submit inquiries.'
    },
    {
      title: '2. How We Use Your Information',
      text: 'Collected data is used strictly to manage student accounts, process memberships, send class schedule notifications, improve studio services, and provide customer support.'
    },
    {
      title: '3. Data Security & Protection',
      text: 'We employ industry-standard encryption and security protocols to safeguard your personal details against unauthorized access, alteration, or disclosure.'
    },
    {
      title: '4. Cookies & Web Analytics',
      text: 'Our platform may utilize essential cookies to enhance your browsing experience, remember session preferences, and measure aggregate site interaction.'
    },
    {
      title: '5. Third-Party Sharing',
      text: 'We respect your privacy and never sell or rent your personal information to third-party advertisers. Disclosure only occurs where mandated by applicable law.'
    },
    {
      title: '6. Contact Administration',
      text: 'If you have any privacy questions or wish to request data updates, please contact the DJD Club administration team.'
    }
  ];

  return (
    <div>
      {/* Hero Header */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container py-3">
          <h1 className="display-4 fw-bold">Privacy Policy</h1>
          <p className="lead text-white-50 mb-0">
            How DJD Club protects and handles your personal information.
          </p>
        </div>
      </section>

      {/* Content Container */}
      <div className="container my-5">
        <div className="card shadow-sm border-0 p-4 p-md-5 mx-auto rounded-4 bg-white" style={{ maxWidth: '840px' }}>
          <div className="vstack gap-4">
            {sections.map((sec, idx) => (
              <div key={idx} className="border-bottom pb-4 last-no-border">
                <h4 className="fw-bold text-primary mb-2">{sec.title}</h4>
                <p className="text-secondary mb-0 lead-sm">{sec.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-4 pt-3">
            <Link to="/" className="btn btn-primary btn-lg rounded-pill px-5 fw-semibold shadow-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
