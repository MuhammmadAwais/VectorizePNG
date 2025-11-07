import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar will be on every page */}
      <Navbar />

      {/* Outlet renders the active page (Home, PngToSvg, etc.) */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
