import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("username");
    if (saved) setName(saved);
  }, []);

  const saveName = () => {
    localStorage.setItem("username", name);
    alert("Saved");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Local Storage Example</h1>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={saveName}>Save</button>
      <p>Stored Name: {name}</p>
    </div>
  );
}

export default App;
