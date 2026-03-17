import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, GraduationCap } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <GraduationCap size={32} />
          <span>EduHub</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/syllabus" className="nav-link">Syllabus</Link>
          <Link to="/papers" className="nav-link">Sample Papers</Link>
          <Link to="/courses" className="nav-link">Courses</Link>
          <Link to="/cart" className="cart-icon nav-link">
            <ShoppingCart size={24} />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
