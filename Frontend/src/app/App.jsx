import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../Feature/Auth/pages/login";
import Register from "../Feature/Auth/pages/register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
