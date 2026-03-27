import { useState, useEffect } from "react";
import "./App.css";

import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import FoodForm from "./components/FoodForm";
import FoodList from "./components/FoodList";
import Summary from "./components/Summary";

function App() {

  // ✅ Load data from localStorage
  const [workouts, setWorkouts] = useState(() => {
    const data = localStorage.getItem("workouts");
    return data ? JSON.parse(data) : [];
  });

  const [foods, setFoods] = useState(() => {
    const data = localStorage.getItem("foods");
    return data ? JSON.parse(data) : [];
  });

  // ✅ Save data
  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem("foods", JSON.stringify(foods));
  }, [foods]);

  // ➕ Add
  const addWorkout = (workout) => {
    setWorkouts((prev) => [...prev, workout]);
  };

  const addFood = (food) => {
    setFoods((prev) => [...prev, food]);
  };

  // ❌ Delete
  const deleteWorkout = (index) => {
    setWorkouts((prev) => prev.filter((_, i) => i !== index));
  };

  const deleteFood = (index) => {
    setFoods((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>🏋️ Fitness Tracker</h1>

      <div className="row">
        {/* LEFT SIDE */}
        <div>
          <WorkoutForm addWorkout={addWorkout} />
          <WorkoutList
            workouts={workouts}
            deleteWorkout={deleteWorkout}
          />
        </div>

        {/* RIGHT SIDE */}
        <div>
          <FoodForm addFood={addFood} />
          <FoodList foods={foods} deleteFood={deleteFood} />
        </div>
      </div>

      {/* SUMMARY */}
      <Summary workouts={workouts} foods={foods} />
    </div>
  );
}

export default App;