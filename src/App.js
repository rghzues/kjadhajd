import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import HomePage from "./components/Home";
~

function App() {
    const isLogin = localStorage.getItem("user");
  return (
      <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={isLogin ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/product/:id"
        element={isLogin ? <ProductDetail /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}

export default App;
