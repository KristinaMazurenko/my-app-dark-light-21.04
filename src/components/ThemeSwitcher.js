import React, { useState, useEffect } from "react";

function ThemeSwitcher() {
  const [theme, setTheme] = useState("white");

  useEffect(() => {
    console.log("Theme changed:", theme);
  }, [theme]);

  return (
    <div
      style={{
        width: "300px",
        height: "300px",
        backgroundColor: theme,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        border: "1px solid black",
      }}
    >
      <button onClick={() => setTheme("#2e003e")}>Dark</button>
      <button onClick={() => setTheme("#d8b4f8")}>Light</button>
    </div>
  );
}

export default ThemeSwitcher;