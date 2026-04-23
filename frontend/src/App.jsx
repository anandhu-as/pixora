import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./Pages/About";
import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import PromptInput from "./Components/PromptInput";
import Gallery from "./Pages/Gallery";

const App = () => {
  return (
    <div className="app-bg">
      <BrowserRouter>
      <NavBar />
      <div className="pt-24 pb-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/promptinput" element={<PromptInput />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
    </BrowserRouter>
    </div>
  );
};

export default App;
