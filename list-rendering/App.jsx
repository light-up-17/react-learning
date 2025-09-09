function App() {
  const fruits = ["Apple", "Banana", "Grapes"];

  return (
    <div>
      <h1>My Fruits</h1>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
