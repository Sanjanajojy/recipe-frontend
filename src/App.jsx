
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Recipes from './Pages/Recipes';
import RecipeDetails from './Pages/RecipeDetails';
import Favourites from './Pages/Favourites';
import MealPlans from './Pages/MealPlans';
import Footer from './Components/Footer';

function App() {

  // Get saved favourites from localStorage
  const [favourites, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem('favourites');
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });

  // Save favourites whenever they change
  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (id) => {
    if (favourites.includes(id)) {
      setFavourites(favourites.filter((item) => item !== id));
    } else {
      setFavourites([...favourites, id]);
    }
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/recipes"
          element={
            <Recipes
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />

        <Route
          path="/recipe/:id"
          element={<RecipeDetails />}
        />

        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />

        <Route path="/meal-plan" element={<MealPlans />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;