import { useState, useEffect } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Stopwatch: {time}s</h1>
      <button onClick={() => setRunning(true)} className="px-2 py-1 border mr-2">Start</button>
      <button onClick={() => setRunning(false)} className="px-2 py-1 border mr-2">Stop</button>
      <button onClick={() => setTime(0)} className="px-2 py-1 border">Reset</button>
    </div>
  );
}
