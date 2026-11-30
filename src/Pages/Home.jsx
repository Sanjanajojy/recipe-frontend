import React, { useState } from 'react';
import './Home.css';
import { FaYoutube } from "react-icons/fa";
import { IoTimerOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";

function Home() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const recipes = [
    {
      id: 1,
      name: 'Chicken Fried Rice',
      time: '20 mins',
      rating: '4.8',
      category: 'Lunch',
      image:
        'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800',
      description:
        'Enjoy homemade chicken fried rice with fresh vegetables and delicious flavors.',
      ingredients: [
        'Cooked rice',
        'Chicken',
        'Carrot',
        'Egg',
        'Soy sauce',
        'Salt and pepper',
      ],
      instructions: [
        'Heat oil in a pan.',
        'Cook the chicken until done.',
        'Add vegetables and egg.',
        'Add cooked rice and soy sauce.',
        'Mix well and serve hot.',
      ],
    },
    {
      id: 2,
      name: 'Vegetable Sandwich',
      time: '10 mins',
      rating: '4.5',
      category: 'Breakfast',
      image:
        'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800',
      ingredients: ['Bread', 'Tomato', 'Cucumber', 'Onion', 'Butter'],
      instructions: [
        'Slice the vegetables.',
        'Spread butter on the bread.',
        'Add the vegetables.',
        'Sprinkle salt and pepper.',
        'Close and serve.',
      ],
    },
    {
      id: 3,
      name: 'Paneer Butter Masala',
      time: '30 mins',
      rating: '4.7',
      category: 'Dinner',
      image:
        'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800',
      ingredients: [
        'Paneer',
        'Tomatoes',
        'Onion',
        'Butter',
        'Cream',
        'Garam masala',
      ],
      instructions: [
        'Heat butter in a pan.',
        'Cook onion and tomatoes.',
        'Blend into a smooth paste.',
        'Add spices, cream and paneer.',
        'Cook and serve.',
      ],
    },
    {
      id: 4,
      name: 'Chocolate Pancakes',
      time: '25 mins',
      rating: '4.6',
      category: 'Desserts',
      image:
        'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800',
      ingredients: ['Flour', 'Milk', 'Egg', 'Sugar', 'Cocoa powder'],
      instructions: [
        'Mix flour, cocoa powder and sugar.',
        'Add milk and egg.',
        'Heat a pan and pour the batter.',
        'Cook both sides.',
        'Add chocolate syrup and serve.',
      ],
    },
  ];

  // Snacks
  const snacks = [
    {
      id: 5,
      name: 'French Fries',
      time: '20 mins',
      image:
        'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500',
      ingredients: ['Potatoes', 'Oil', 'Salt', 'Pepper'],
      instructions: [
        'Cut potatoes into strips.',
        'Wash and dry them.',
        'Fry until golden brown.',
        'Add salt and pepper.',
      ],
    },
    {
      id: 6,
      name: 'Pizza',
      time: '30 mins',
      image:
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500',
      ingredients: ['Pizza base', 'Tomato sauce', 'Cheese', 'Onion', 'Capsicum'],
      instructions: [
        'Spread sauce on the base.',
        'Add cheese and vegetables.',
        'Bake until cooked.',
        'Slice and serve.',
      ],
    },
    {
      id: 7,
      name: 'Samosa',
      time: '30 mins',
      image:
        'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500',
      ingredients: ['Flour', 'Potatoes', 'Onion', 'Spices', 'Oil'],
      instructions: [
        'Prepare the dough.',
        'Cook potatoes with spices.',
        'Fill and fold the dough.',
        'Fry until golden brown.',
      ],
    },
    {
      id: 8,
      name: 'Sandwich',
      time: '10 mins',
      image:
        'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500',
      ingredients: ['Bread', 'Tomato', 'Cucumber', 'Butter', 'Cheese'],
      instructions: [
        'Spread butter on bread.',
        'Add vegetables and cheese.',
        'Close the sandwich.',
        'Toast and serve.',
      ],
    },
    {
      id: 9,
      name: 'Burger',
      time: '20 mins',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
      ingredients: ['Burger buns', 'Patty', 'Lettuce', 'Tomato', 'Cheese'],
      instructions: [
        'Cook the patty thoroughly.',
        'Toast the buns.',
        'Add vegetables, patty and cheese.',
        'Serve the burger.',
      ],
    },
    {
      id: 10,
      name: 'Donuts',
      time: '40 mins',
      image:
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500',
      ingredients: ['Flour', 'Milk', 'Sugar', 'Yeast', 'Butter'],
      instructions: [
        'Mix the ingredients.',
        'Knead the dough and let it rise.',
        'Shape the donuts.',
        'Fry and decorate.',
      ],
    },
    {
      id: 11,
      name: 'Spring Rolls',
      time: '25 mins',
      image:
        'https://images.unsplash.com/photo-1544025162-d76694265947?w=500',
      ingredients: ['Spring roll sheets', 'Cabbage', 'Carrot', 'Onion'],
      instructions: [
        'Cook the vegetables.',
        'Place filling in the sheets.',
        'Roll and seal the edges.',
        'Fry until crispy.',
      ],
    },
    {
      id: 12,
      name: 'Nachos',
      time: '15 mins',
      image:
        'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500',
      ingredients: ['Tortilla chips', 'Cheese', 'Tomato', 'Onion'],
      instructions: [
        'Arrange chips on a plate.',
        'Add cheese and vegetables.',
        'Heat until cheese melts.',
        'Serve immediately.',
      ],
    },
  ];

  // Desserts
  const desserts = [
    {
      id: 13,
      name: 'Chocolate Cake',
      time: '45 mins',
      image:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
      ingredients: ['Flour', 'Cocoa powder', 'Sugar', 'Eggs', 'Butter'],
      instructions: [
        'Mix flour, cocoa and sugar.',
        'Add eggs and butter.',
        'Pour into a cake pan.',
        'Bake until cooked.',
      ],
    },
    {
      id: 14,
      name: 'Ice Cream',
      time: '4 hours',
      image:
        'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500',
      ingredients: ['Milk', 'Cream', 'Sugar', 'Vanilla essence'],
      instructions: [
        'Mix all ingredients.',
        'Pour into a freezer-safe container.',
        'Freeze until firm.',
        'Scoop and serve.',
      ],
    },
    {
      id: 15,
      name: 'Fruit Dessert',
      time: '15 mins',
      image:
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
      ingredients: ['Mixed fruits', 'Fresh cream', 'Honey'],
      instructions: [
        'Wash and chop the fruits.',
        'Mix with fresh cream.',
        'Add honey.',
        'Chill and serve.',
      ],
    },
    {
      id: 16,
      name: 'Cupcakes',
      time: '30 mins',
      image:
        'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=500',
      ingredients: ['Flour', 'Sugar', 'Eggs', 'Butter', 'Milk'],
      instructions: [
        'Mix the ingredients.',
        'Pour into cupcake liners.',
        'Bake until cooked.',
        'Cool and decorate.',
      ],
    },
    {
      id: 17,
      name: 'Pancakes',
      time: '15 mins',
      image:
        'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500',
      ingredients: ['Flour', 'Milk', 'Egg', 'Sugar', 'Butter'],
      instructions: [
        'Mix the ingredients.',
        'Heat a pan with butter.',
        'Cook both sides.',
        'Serve with syrup.',
      ],
    },
    {
      id: 18,
      name: 'Brownies',
      time: '35 mins',
      image:
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500',
      ingredients: ['Chocolate', 'Butter', 'Sugar', 'Flour', 'Eggs'],
      instructions: [
        'Melt chocolate and butter.',
        'Mix in sugar, eggs and flour.',
        'Pour into a baking pan.',
        'Bake and allow to cool.',
      ],
    },
    {
      id: 19,
      name: 'Cookies',
      time: '25 mins',
      image:
        'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500',
      ingredients: ['Flour', 'Butter', 'Sugar', 'Egg', 'Chocolate chips'],
      instructions: [
        'Mix butter and sugar.',
        'Add egg, flour and chocolate chips.',
        'Shape the cookies.',
        'Bake until golden.',
      ],
    },
    {
      id: 20,
      name: 'Cheesecake',
      time: '4 hours',
      image:
        'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500',
      ingredients: ['Cream cheese', 'Sugar', 'Biscuits', 'Butter', 'Cream'],
      instructions: [
        'Crush biscuits and mix with butter.',
        'Press into a cake pan.',
        'Mix cream cheese, sugar and cream.',
        'Pour over the base and chill.',
      ],
    },
  ];

  const allRecipes = [...recipes, ...snacks, ...desserts];

  const today = new Date().getDate();

  const todaySpecial = allRecipes[today % allRecipes.length];

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  return (
    <div className="home-page">

   

      <section className="home-hero">
        <div className="hero-content">
          <h1>
            Find Your Next
            <br />
            <span>Delicious Recipe</span>
          </h1>

          <p>
            Discover, cook and enjoy delicious meals every day
          </p>
        </div>
      </section>

   
      <section className="watch-section">
        <h2 className="section-title">Watch & Learn</h2>

        <p className="section-subtitle">
          Watch easy cooking tutorials and learn new recipes step by step.
        </p>

        <div className="video-card">
          <div className="video-icon">
            <FaYoutube />
          </div>

          <h4>Discover Delicious Recipes</h4>

          <p>
            Learn how to prepare your favorite dishes with cooking videos.
          </p>

          
            <a href="https://www.youtube.com/results?search_query=easy+cooking+recipes"
                  target="_blank"
         rel="noopener noreferrer" className="video-button" >
            Watch Cooking Videos on YouTube
          </a>
        </div>
      </section>

    
      <section className="today-special">
        <div className="today-special-content">

          <div className="today-special-text">

            <span className="special-label">
              TODAY'S SPECIAL
            </span>

            <h2>{todaySpecial.name}</h2>

            <p>
              {todaySpecial.description ||
                `Enjoy this delicious ${todaySpecial.name} today!`}
            </p>

            <div className="special-info">

              <span>
                <IoTimerOutline /> {todaySpecial.time}
              </span>

              <span>
                {todaySpecial.category || 'Special'}
              </span>

              {todaySpecial.rating && (
                <span>
                  <CiHeart /> {todaySpecial.rating}
                </span>
              )}

            </div>

            <button
              className="special-btn"
              onClick={() => handleRecipeClick(todaySpecial)}
            >
              View Recipe
            </button>

          </div>

          <div className="today-special-image">
            <img
              src={todaySpecial.image}
              alt={todaySpecial.name}
            />
          </div>

        </div>
      </section>



      <section className="categories-section">

        <h2 className="section-title">
          Snacks
        </h2>

        <div className="row g-4 mb-5">

          {snacks.map((item) => (

            <div
              className="col-6 col-md-4 col-lg-3"
              key={item.id}  >

              <div className="gallery-card">

                <img
                  src={item.image}
                  alt={item.name}  />

                <div className="gallery-card-body">

                  <h5>{item.name}</h5>

                  <p>
                    <IoTimerOutline /> {item.time}
                  </p>

                  <button
                    className="recipe-view-btn"
                    onClick={() => handleRecipeClick(item)}
                  >
                    View Recipe
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Desserts */}
        <h2 className="section-title mt-4">
          Desserts
        </h2>

        <div className="row g-4">

          {desserts.map((item) => (

            <div
              className="col-6 col-md-4 col-lg-3"
              key={item.id}
            >

              <div className="gallery-card">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="gallery-card-body">

                  <h5>{item.name}</h5>

                  <p>
                    <IoTimerOutline /> {item.time}
                  </p>

                  <button
                    className="recipe-view-btn"
                    onClick={() => handleRecipeClick(item)}
                  >
                    View Recipe
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

  {/* Recipe Details Modal */}



      {selectedRecipe && (

        <div
          className="recipe-details-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedRecipe(null);
            }
          }}>

          <div className="recipe-details-box">

            <button
              className="close-details"
              onClick={() => setSelectedRecipe(null)}
              aria-label="Close recipe details" >
              <RxCross1 />
            </button>

            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.name}
              className="details-image"
            />

            <h2>
              {selectedRecipe.name}
            </h2>

            <p>
              <strong>Cooking Time:</strong>{" "}
              {selectedRecipe.time}
            </p>

            {selectedRecipe.rating && (
              <p>
                <strong>Rating:</strong>{" "}
                {selectedRecipe.rating}
              </p>
            )}

            <hr />

            <h4>
              Ingredients
            </h4>

            <ul>
              {selectedRecipe.ingredients.map((item, index) => (
                <li key={index}>
                  {item}
                </li>
              ))}
            </ul>

            <hr />

            <h4>
              Cooking Instructions
            </h4>

            <ol>
              {selectedRecipe.instructions.map((step, index) => (
                <li key={index}>
                  {step}
                </li>
              ))}
            </ol>

          </div>

        </div>

      )}

    </div>
  );
}

export default Home;