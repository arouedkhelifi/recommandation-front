// src/App.js
import 'boosted/dist/css/boosted.min.css';
import 'boosted/dist/css/orange-helvetica.min.css';
import 'boosted/dist/js/boosted.bundle.min.js';
import { useEffect, useState } from "react";
import MainContent from "./components/MainContent";
import Navbar from "./components/NavBar";
import Sidebar from "./components/Sidebar";

function App() {
  const [mode, setMode] = useState("dark"); // "light" | "dark" | "auto"
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (mode === "auto") {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(isDark);
    } else {
      setDarkMode(mode === "dark");
    }
    document.body.classList.toggle("boosted-dark", darkMode);
  }, [mode, darkMode]);

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} mode={mode} setMode={setMode} />
      <div>
        <div className="row flex-nowrap">
          <Sidebar />
          <div className="col py-3">
            <MainContent />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
