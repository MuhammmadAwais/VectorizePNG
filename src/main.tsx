import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import PngToSvgConverter from "./pages/PngToSvgConverter";
import PortraitVectorConverter from "./pages/PortraitVectorConverter";
import Chatbot from "./pages/Chatbot";
import Login from "./pages/Login";
import "./index.css"; // Your main tailwind styles

// 1. Define all your routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App is the main layout (Navbar + Outlet)
    children: [
      {
        path: "/",
        element: <Home />, // Gallery
      },
      {
        path: "/png-to-svg",
        element: <PngToSvgConverter />,
      },
      {
        path: "/portrait-vector",
        element: <PortraitVectorConverter />,
      },
      {
        path: "/chatbot",
        element: <Chatbot />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);

// 2. Render the app
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
