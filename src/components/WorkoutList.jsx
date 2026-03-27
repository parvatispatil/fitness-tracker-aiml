function WorkoutList({ workouts, deleteWorkout }) {
  return (
    <div className="card">
      <h3>Workout List</h3>
      <ul>
        {workouts.map((w, index) => (
          <li key={index}>
            {w.name} - {w.duration} min - {w.calories} cal
            <button onClick={() => deleteWorkout(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default WorkoutList;