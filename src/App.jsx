import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import TechPartner from "./pages/TechPartner";



// import Services from "./pages/Services";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="team" element={<Team />} />
        <Route path="/tech-partner" element={<TechPartner />} />


      </Route>


    </Routes>

  );
}

export default App;
