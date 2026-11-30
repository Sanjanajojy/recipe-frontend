
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../Services/api';

function Favourites({ favourites = [], toggleFavourite }) {
  const navigate = useNavigate();

  const [recipes, setRecipes] = useState([]);

  // GET: Fetch recipes from server
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await api.get('/recipes');
        setRecipes(response.data);
      } catch (error) {
        console.log('Error fetching recipes:', error);
      }
    };

    fetchRecipes();
  }, []);

  // Filter favourite recipes
  const favouriteRecipes = recipes.filter((recipe) =>
    favourites.some((id) => String(id) === String(recipe.id))
  );

  return (
    <div
      style={{ minHeight: '100vh', backgroundImage: ` linear-gradient(rgba(255,255,255,0.78), rgba(255,255,255,0.78)), url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600')  `, backgroundSize: 'cover', backgroundPosition: 'center',
          backgroundAttachment: 'fixed', paddingTop: '1px', paddingBottom: '30px' }} >
     <div className="container mt-5">
        <h2 className="text-center mb-4 text-success fw-bold">  My Favourite Recipes</h2>

        {favouriteRecipes.length === 0 ? (
          <p className="text-center text-muted"> No favourite recipes yet! </p> ) : (
             <div className="row">
     {favouriteRecipes.map((recipe) => (

         <div className="col-md-4 mb-4" key={recipe.id}>

        <div className="card h-100 shadow border-0"> {recipe.image && (

        <img src={recipe.image} className="card-img-top" alt={recipe.name} style={{ height: '200px', objectFit: 'cover' }} /> )}

        <div className="card-body">
     <h5 className="card-title"> {recipe.name} </h5>

   <p> Cooking Time: {recipe.cookTime || recipe.time || 'Not specified'}</p>

 <p>Category: {recipe.category}</p>

     <button className="btn btn-success" onClick={() => navigate(`/recipe/${recipe.id}`)} > View Recipe </button>

     <button className="btn btn-danger ms-2 mt-2" onClick={() => toggleFavourite(recipe.id)} >Remove Favourite</button>
               
               
     </div>
     </div>
     </div> ))}
 </div>
 )}
      </div>
    </div>
  );
}

export default Favourites;