import { useState } from "react";

function FoodForm({ addFood }) {
  const [food, setFood] = useState("");
  const [calories, setCalories] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!food || !calories) {
      alert("Enter all fields");
      return;
    }

    addFood({
      food,
      calories,
    });

    setFood("");
    setCalories("");
  };

  return (
    <div className="card">
      <h3>Add Food</h3>

      <form onSubmit={handleSubmit}>
        {/* ✅ TEXT ONLY INPUT */}
        <input
          type="text"
          placeholder="Food Name"
          value={food}
          onChange={(e) => {
            const value = e.target.value;

            // ✅ allow only letters + space
            if (/^[A-Za-z\s]*$/.test(value)) {
              setFood(value);
            }
          }}
        />

        <input
          type="number"
          placeholder="Calories"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default FoodForm;