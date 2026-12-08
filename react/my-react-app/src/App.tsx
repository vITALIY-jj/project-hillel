
import { BrowserRouter, Routes, Route, NavLink } from "react-router";

import Home from "./components/home";
import About from "./components/about";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navigation">
          <NavLink to="/" end className={({ isActive }) => isActive ? "active-link" : ""}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>
            About
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>
            Contact
          </NavLink>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
