import { Routes, Route } from "react-router";
import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Registro/RegisterPage";
import HomePage from "./pages/Home/HomePage";
import CartPage from "./pages/Carrito/CartPage";
import CheckoutPage from "./pages/Checkout/CheckoutPage";
import ConfirmationPage from "./pages/Confirmacion/ConfirmationPage";
import ProtectedRoute from "./router/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />
      <Route path="/carrito" element={<CartPage />} />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        }
      />
      <Route path="/confirmacion" element={<ConfirmationPage />} />
    </Routes>
  );
}

export default App;
