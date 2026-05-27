import React from 'react';
import { Routes, Route, Link } from "react-router-dom";
import Birthday from './Birthday.js';
import Anniversary from './Anniversary.js';
import Cake from './Cake.js';
import Gifts from './Gifts.js';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="container-fluid">
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <h3 className="navbar-brand">Admin Dashboard</h3>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link to="/birthday" className="nav-link">Birthday</Link>
              </li>
              <li className="nav-item">
                <Link to="/anniversary" className="nav-link">Anniversary</Link>
              </li>
              <li className="nav-item">
                <Link to="/cake" className="nav-link">Cake</Link>
              </li>
              <li className="nav-item">
                <Link to="/Gifts" className="nav-link">Gifts</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="p-4 bg-light">
        <Routes>
          <Route path="/birthday" element={<Birthday />} />
          <Route path="/anniversary" element={<Anniversary />} />
          <Route path="/cake" element={<Cake />} />
          <Route path="/Gifts" element={<Gifts />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
