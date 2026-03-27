function Summary({ workouts, foods }) {
  const totalBurned = workouts.reduce(
    (sum, w) => sum + Number(w.calories),
    0
  );

  const totalIntake = foods.reduce(
    (sum, f) => sum + Number(f.calories),
    0
  );

  const remaining = totalIntake - totalBurned;

  return (
    <div className="card">
      <h3>📊 Summary</h3>

      <p>🔥 Calories Burned: {totalBurned}</p>
      <p>🍔 Calories Intake: {totalIntake}</p>
      <p>
        ⚖️ Remaining:{" "}
        <strong style={{ color: remaining >= 0 ? "green" : "red" }}>
          {remaining}
        </strong>
      </p>
    </div>
  );
}

export default Summary;