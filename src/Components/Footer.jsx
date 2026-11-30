import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h3 className="footer-logo">Recipe Finder</h3>
            <p>
              Discover delicious recipes, explore new flavors,
              and plan your meals easily with Recipe Finder.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/recipes">Recipes</Link></li>
              <li><Link to="/favourites">Favourites</Link></li>
              <li><Link to="/meal-plan">Meal Planner</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5>Contact Us</h5>
            <p>Email: support@recipefinder.com</p>
            <p>Explore. Cook. Enjoy.</p>
          </div>

        </div>

        <hr />

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Recipe Finder.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;