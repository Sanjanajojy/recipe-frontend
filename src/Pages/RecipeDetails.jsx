
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(`http://localhost:4000/recipes/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Recipe not found');
        }
        return response.json();
      })
      .then((data) => {
        setRecipe(data);
      })
      .catch(() => {
        setRecipe(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading recipe...</h3>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mt-5 text-center">
        <h3>Recipe not found!</h3>
        <button
          className="btn btn-success mt-3"
          onClick={() => navigate('/recipes')}
        >
          Back to Recipes
        </button>
      </div>
    );
  }

  const ingredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : typeof recipe.ingredients === 'string'
      ? recipe.ingredients.split(',').map((item) => item.trim()).filter(Boolean)
      : [];

  const instructions = Array.isArray(recipe.instructions)
    ? recipe.instructions
    : typeof recipe.instructions === 'string'
      ? recipe.instructions.split('\n').map((step) => step.trim()).filter(Boolean)
      : [];

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow">
        <div className="card-body">
          <h2 className="text-success mb-3">
            {recipe.name}
          </h2>

          <p>
            <strong>Cooking Time:</strong>{' '}
            {recipe.cookTime || recipe.time || 'Not specified'}
          </p>

          {recipe.image && (
            <img
              src={recipe.image}
              alt={recipe.name}
              className="img-fluid rounded mb-4"
              style={{ maxHeight: '350px', objectFit: 'cover', width: '100%' }}
            />
          )}

          <hr />

          <h4>Ingredients</h4>
          {ingredients.length > 0 ? (
            <ul>
              {ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>Ingredients not available.</p>
          )}

          <hr />

          <h4>Cooking Instructions</h4>
          {instructions.length > 0 ? (
            <ol>
              {instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          ) : (
            <p>Instructions not available.</p>
          )}

          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
              recipe.name + ' recipe'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-danger mt-3 me-2"
          >
            Watch on YouTube
          </a>

          <button
            className="btn btn-success mt-3"
            onClick={() => navigate('/recipes')}
          >
            Back to Recipes
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;