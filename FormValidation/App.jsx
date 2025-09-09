import { useState } from "react";

export default function FormValidation() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Invalid email");
    } else {
      setError("");
      alert("Submitted: " + email);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Form Validation</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="border p-1 mr-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="bg-green-500 text-white px-2 py-1">Submit</button>
      </form>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
