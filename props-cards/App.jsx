import Card from "./Card";

function App() {
  return (
    <div>
      <h1>My Cards</h1>
      <Card title="React" description="A JavaScript library for UI." />
      <Card title="Vue" description="Another frontend framework." />
      <Card title="Angular" description="A full-fledged framework." />
    </div>
  );
}

export default App;
