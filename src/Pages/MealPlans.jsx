
import React, { useState, useEffect } from 'react';
import api from '../Services/api';

function MealPlans() {
  const [day, setDay] = useState('Monday');
  const [meal, setMeal] = useState('Breakfast');
  const [recipe, setRecipe] = useState('');
  const [plans, setPlans] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET: Fetch recipes and meal plans from server
  useEffect(() => {
    const fetchData = async () => {
      try {
        const recipeResponse = await api.get('/recipes');
        setRecipes(recipeResponse.data);

        const planResponse = await api.get('/mealPlans');
        setPlans(planResponse.data);
      } catch (error) {
        console.log('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // POST: Add a new meal plan
  const addPlan = async () => {
    if (recipe === '') {
      alert('Please select a recipe!');
      return;
    }

    const newPlan = {
      day,
      meal,
      recipe
    };

    try {
      const response = await api.post('/mealPlans', newPlan);

      setPlans((prevPlans) => [...prevPlans, response.data]);
      setRecipe('');
      alert('Meal plan added successfully!');
    } catch (error) {
      console.log('Error adding meal plan:', error);
      alert('Failed to add meal plan!');
    }
  };

  // DELETE: Remove a meal plan
  const removePlan = async (id) => {
    try {
      await api.delete(`/mealPlans/${id}`);

      setPlans((prevPlans) =>
        prevPlans.filter((item) => item.id !== id)
      );
    } catch (error) {
      console.log('Error removing meal plan:', error);
      alert('Failed to remove meal plan!');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.55), rgba(255,255,255,0.55)),
          url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600')`,
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', padding: '30px 0'}}  >
      <div className="container">
        <h1 className="text-center fw-bold text-success mb-2">
          Meal Planner
        </h1>

  <p className="text-center text-muted mb-5">  Plan your meals for the week and stay organized!</p>

        <div className="row g-4">
          {/* Left side: Add Meal Plan */}
          <div className="col-lg-4">
            <div
              className="card border-0 shadow p-4 h-100"
              style={{ borderRadius: '15px' }} >

 <h4 className="fw-bold text-success mb-4">  + Add Meal Plan </h4>

  <label className="form-label fw-semibold"> Select Day </label>

              <select
                className="form-select mb-3"
                value={day}
                onChange={(e) => setDay(e.target.value)}  >
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
                <option>Sunday</option>
              </select>

              <label className="form-label fw-semibold">   Select Meal </label>

              <select
                className="form-select mb-3"
                value={meal}
                onChange={(e) => setMeal(e.target.value)}  >
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
              </select>

   <label className="form-label fw-semibold">
                Select Recipe
              </label>

    <select  className="form-select mb-4" value={recipe}
     onChange={(e) => setRecipe(e.target.value)}  >
                <option value="">Choose a recipe</option>

                {recipes.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>

      <button className="btn btn-success w-100 py-2"
                onClick={addPlan} disabled={loading || recipes.length === 0}  > + Add to Meal Plan</button>

              <div
                className="mt-4 p-3"
                style={{
                  backgroundColor: '#eaf5e6',
                  borderRadius: '10px',
                  color: '#356b35'
                }} >
                Plan your meals ahead and make healthy eating a habit!
              </div>
            </div>
          </div>

          {/* Right side: My Meal Plans */}
          <div className="col-lg-8">
                 <div className="card border-0 shadow p-4 h-100"  style={{ borderRadius: '15px' }} >
              <h4 className="fw-bold text-success mb-4">
                My Meal Plans
              </h4>

              {loading ? (
                <p className="text-center text-muted mt-4">
                  Loading meal plans...
                </p>
              ) : plans.length === 0 ? (
                <p className="text-center text-muted mt-4">
                  No meal plans added yet!
                </p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {plans.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex align-items-center gap-3 p-3 border rounded bg-white" >
                      <div
                        className="text-center p-3"
                        style={{
                          backgroundColor: '#edf5e8',
                          borderRadius: '10px',
                          minWidth: '90px'
                        }}  >
                        <h6 className="fw-bold text-success mb-1">
                          {item.day.slice(0, 3).toUpperCase()}
                        </h6>
                        <small>{item.meal}</small>
                      </div>

           <div className="flex-grow-1">
            <h6 className="fw-bold text-success mb-1">   {item.meal} </h6>
             <p className="mb-0">{item.recipe}</p>
                      </div>

                      <button  className="btn btn-outline-danger btn-sm" onClick={() => removePlan(item.id)}  >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MealPlans;