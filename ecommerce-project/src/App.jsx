import { HomePage } from "./pages/HomePage";
import { Routes, Route } from "react-router";
import "./App.css";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage></HomePage>} />;
      <Route path="checkout.html" element={<div>Test chackout pageS</div>} />
    </Routes>
  );
}

export default App;
