
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaHeart,
  FaRegHeart,
  FaClock,
  FaUtensils
} from 'react-icons/fa';

function Recipes({ favourites = [], toggleFavourite }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [recipes, setRecipes] = useState([]);

  const navigate = useNavigate();

  // Fetch recipes from JSON Server
  useEffect(() => {
    fetch('http://localhost:4000/recipes')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch recipes');
        }
        return response.json();
      })
      .then((data) => setRecipes(data))
      .catch((error) => console.log(error));
  }, []);

  // Search and category filtering
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div
      className="py-5"
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5f8f3'
      }}>
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-success">
            <FaUtensils className="me-3" />
            Explore Recipes
          </h1>

          <p className="text-secondary fs-5">
            Discover delicious recipes for every meal.
          </p>
        </div>

        {/* Search and Category */}
        <div className="row justify-content-center mb-5">
          <div className="col-md-7 mb-3">
            <div className="input-group shadow-sm">
              <span className="input-group-text bg-white text-success">
                <FaSearch />
              </span>

              <input
                type="text"
                className="form-control py-3"
                placeholder="Search your favourite recipe..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <select
              className="form-select py-3 shadow-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)} >
              <option value="All">All Categories</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
            </select>
          </div>
        </div>

        {/* Recipe Count */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold text-dark">
            All Recipes
          </h4>

          <span className="badge bg-success rounded-pill px-3 py-2">
            {filteredRecipes.length} Recipes
          </span>
        </div>

        {/* Recipe Cards */}
        <div className="row">
          {filteredRecipes.map((recipe) => (
            <div className="col-lg-4 col-md-6 mb-4" key={recipe.id}>
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                {/* Recipe Image */}
                {recipe.image && (
                  <img
                    src={recipe.image}
                    className="card-img-top"
                    alt={recipe.name}
                    style={{
                      height: '230px',
                      objectFit: 'cover'
                    }}
                  />
                )}

                <div className="card-body p-4">

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                      {recipe.category}
                    </span>

                    <button
                      className={`btn btn-sm ${
                        favourites.some(
                          (id) => String(id) === String(recipe.id)
                        )
                          ? 'btn-danger'
                          : 'btn-outline-danger'
                      } rounded-circle`}
                      onClick={() => toggleFavourite(recipe.id)}
                      title={
                        favourites.some(
                          (id) => String(id) === String(recipe.id)
                        )
                          ? 'Remove Favourite'
                          : 'Add Favourite'
                      }>
                      {favourites.some(
                        (id) => String(id) === String(recipe.id)
                      )
                        ? <FaHeart />
                        : <FaRegHeart />}
                    </button>
                  </div>

                  <h5 className="card-title fw-bold mb-3">
                    {recipe.name}
                  </h5>

                  <p className="text-secondary mb-4">
                    <FaClock className="me-2 text-success" />
                    {recipe.cookTime || recipe.time}
                  </p>

                  <button
                    className="btn btn-success w-100 rounded-pill py-2 fw-semibold"
                    onClick={() => navigate(`/recipe/${recipe.id}`)}
                  >
                    View Recipe
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Recipes Found */}
        {filteredRecipes.length === 0 && (
          <div className="text-center py-5">
            <FaSearch className="text-secondary mb-3" size={40} />

            <h4 className="fw-bold text-dark">
              No Recipes Found!
            </h4>

            <p className="text-secondary">
              Try searching with a different recipe name or category.
            </p>

            <button
              className="btn btn-outline-success rounded-pill px-4"
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Recipes;