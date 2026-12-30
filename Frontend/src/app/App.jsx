import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Feature/Auth/pages/Home";
import Login from "../Feature/Auth/pages/login";
import Register from "../Feature/Auth/pages/register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
