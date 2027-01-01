
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home.jsx";
import About from "./pages/public/About.jsx";
import Courses from "./pages/public/Courses.jsx";
import Learning from "./pages/student/Learning.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/learning" element={<Learning />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
