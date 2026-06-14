import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Detection from "./pages/Detection";
import Weather from "./pages/Weather";
import Chatbot from "./pages/Chatbot";
import Diseases from "./pages/Diseases";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/detect"
          element={<Detection />}
        />

        <Route
          path="/weather"
          element={<Weather />}
        />

        <Route
          path="/chatbot"
          element={<Chatbot />}
        />

        <Route
          path="/diseases"
          element={<Diseases />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;