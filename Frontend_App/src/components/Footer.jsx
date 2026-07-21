import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center p-4 mt-auto border-top border-secondary">
      <div className="container">
        <p className="mb-2 text-white-50">
          &copy; {new Date().getFullYear()} DJD Club. All Rights Reserved.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/privacy" className="text-white-50 text-decoration-none hover-white">
            Privacy Policy
          </Link>
          <span className="text-secondary">|</span>
          <Link to="/terms" className="text-white-50 text-decoration-none hover-white">
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
