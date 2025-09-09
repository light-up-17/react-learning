import { useState } from "react";

export default function ThemeSwitcher() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "bg-black text-white p-4 min-h-screen" : "bg-white text-black p-4 min-h-screen"}>
      <h1 className="text-2xl font-bold">Theme Switcher</h1>
      <button className="mt-2 px-2 py-1 border" onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>
    </div>
  );
}
