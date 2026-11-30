import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaUtensils,
  FaHome,
  FaHeart,
  FaCalendarAlt,
  FaBookOpen
} from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
         <FaUtensils className="me-2" /> Recipe Planner
        </Link>

        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/"><FaHome className="me-1" />Home</Link>
          <Link className="nav-link" to="/recipes"><FaBookOpen className="me-1" />Recipes</Link>
          <Link className="nav-link" to="/favourites"> <FaHeart className="me-1" />Favourites</Link>
         
<Link className="nav-link" to="/meal-plan">
  <FaCalendarAlt className="me-1" />  Meal Plans
</Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;