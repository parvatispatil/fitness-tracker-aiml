function FoodList({ foods, deleteFood }) {
  return (
    <div className="card">
      <h3>Food List</h3>
      <ul>
        {foods.map((f, index) => (
          <li key={index}>
            {f.food} - {f.calories} cal
            <button onClick={() => deleteFood(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FoodList;