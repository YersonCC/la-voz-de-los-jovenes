import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import Home from "./pages/Home";
import Resultados from "./pages/Resultados";
import PeriodicoAudiovisual from "./pages/PeriodicoAudiovisual";
import { BrowserRouter, Routes, Route } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resultados" element={<Resultados />} />
        <Route path="/periodico" element={<PeriodicoAudiovisual />} />
      </Routes>
    </App>
  </BrowserRouter>
);
