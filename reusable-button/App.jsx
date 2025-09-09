import Button from "./Button";

function App() {
  const handleClick = (msg) => alert(msg);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Reusable Button Example</h1>
      <Button label="Click Me 1" onClick={() => handleClick("Hello 1")} />
      <Button label="Click Me 2" onClick={() => handleClick("Hello 2")} />
    </div>
  );
}

export default App;
