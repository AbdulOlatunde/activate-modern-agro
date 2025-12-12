import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Contact from "./Contact";
import About from "./About";
import Articles from "./Articles";
import Faqs from "./Faqs";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route path="/articles" element={<Articles />} />
      <Route path="/faq" element={<Faqs />} />
      {/* Later we'll add: 
          <Route path="/store" element={<Store />} />
          
      */}
    </Routes>
  );
}

export default App;
