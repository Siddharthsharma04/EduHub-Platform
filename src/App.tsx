import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Syllabus from './pages/Syllabus';
import Papers from './pages/Papers';
import Courses from './pages/Courses';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';
import './styles/main.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main style={{ paddingBottom: '4rem' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/syllabus" element={<Syllabus />} />
              <Route path="/papers" element={<Papers />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <footer style={{ background: '#1e293b', color: 'white', padding: '3rem 0', marginTop: 'auto' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ marginBottom: '0.5rem' }}>EduHub</h2>
                <p style={{ color: '#94a3b8' }}>Empowering students through accessible education.</p>
              </div>
              <div style={{ color: '#94a3b8' }}>
                © 2026 EduHub Platform. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
