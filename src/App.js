import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import BetterPricePage from "./pages/BetterPricePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/better-price" element={<BetterPricePage />} />
        <Route path="/better-price" element={<BetterPricePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
