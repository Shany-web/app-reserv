
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./pages/home/HomePage";
import Services from "./pages/services/Services";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
