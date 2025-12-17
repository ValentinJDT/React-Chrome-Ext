import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";

import Home from "./views/Home";
import Settings from "./views/Settings";
import SettingsContext from "./contexts/SettingsContext";
import { useState } from "react";

function App() {
  const [className, setClassName] = useState<string | undefined>(undefined);
  const [x, setX] = useState<number | string>("10em");
  const [y, setY] = useState<number | string>("10em");
  const setSize = (x: number | string, y: number | string) => {
    setX(x);
    setY(y);
  };

  return (
    <SettingsContext.Provider
      value={{
        setClassName,
        setSize,
        setX,
        setY,
        x,
        y,
      }}
    >
      <div
        className={className}
        style={{
          width: x || "10em",
          height: y || "10em",
        }}
      >
        <HashRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </HashRouter>
      </div>
    </SettingsContext.Provider>
  );
}

export default App;
