import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Counter from "./components/counter";
import Timer from "./components/timer";
import Calendar from "./components/Calendar";
import Navbar from "./components/Navbar";
import About from "./components/About";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/timer" element={<Timer />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
