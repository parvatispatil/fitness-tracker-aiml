import { useState } from "react";

function WorkoutForm({ addWorkout }) {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !duration) {
      alert("Enter all fields");
      return;
    }

    addWorkout({
      name,
      duration,
      calories: duration * 5,
    });

    setName("");
    setDuration("");
  };

  return (
    <div className="card">
      <h3>Add Workout</h3>

      <form onSubmit={handleSubmit}>
        {/* ✅ TEXT ONLY INPUT */}
        <input
          type="text"
          placeholder="Workout Name"
          value={name}
          onChange={(e) => {
            const value = e.target.value;

            // ✅ allow only letters + space
            if (/^[A-Za-z\s]*$/.test(value)) {
              setName(value);
            }
          }}
        />

        <input
          type="number"
          placeholder="Duration (min)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default WorkoutForm;