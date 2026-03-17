import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <h1>Elevate Your Learning</h1>
        <p>Access high-quality study materials, syllabus guides, and professional courses designed to help you succeed.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/courses" className="btn btn-primary">
            Browse Courses
            <ArrowRight size={20} />
          </Link>
          <Link to="/syllabus" className="btn" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
            <BookOpen size={20} />
            View Syllabus
          </Link>
          <Link to="/papers" className="btn" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
            <FileText size={20} />
            Past Papers
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
