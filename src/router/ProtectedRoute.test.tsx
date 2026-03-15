import { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { Provider } from "react-redux";
import { MemoryRouter, Routes, Route, useLocation } from "react-router";
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { ThemeProvider } from "styled-components";
import ProtectedRoute from "./ProtectedRoute";
import authReducer from "../store/slices/authSlice";
import productsReducer from "../store/slices/productsSlice";
import cartReducer from "../store/slices/cartSlice";
import checkoutReducer from "../store/slices/checkoutSlice";
import orderReducer from "../store/slices/orderSlice";
import { theme } from "../styles/theme";

// --- Reducer combinado para tests (igual que en test-utils) ---
const testRootReducer = combineReducers({
  auth: authReducer,
  products: productsReducer,
  cart: cartReducer,
  checkout: checkoutReducer,
  order: orderReducer,
});

// --- Tipo compartido para el estado de los tests ---
type TestState = {
  auth: {
    isAuthenticated: boolean;
    user: null | { email: string; name: string };
  };
  products: { items: never[] };
  cart: { items: never[] };
  checkout: { order: null };
  order: { orders: never[] };
};

// --- Estados base reutilizables ---
const unauthState: TestState = {
  auth: { isAuthenticated: false, user: null },
  products: { items: [] },
  cart: { items: [] },
  checkout: { order: null },
  order: { orders: [] },
};

const authState: TestState = {
  auth: {
    isAuthenticated: true,
    user: { email: "usuario@luxurymen.com", name: "Usuario Test" },
  },
  products: { items: [] },
  cart: { items: [] },
  checkout: { order: null },
  order: { orders: [] },
};

// --- Render local con MemoryRouter ---
// Monta una mini-app con dos rutas: /login y /checkout (protegida).
// La ruta inicial siempre es /checkout.
function renderProtectedRoute(
  preloadedState: TestState,
  loginElement: React.ReactElement = <div>PAGINA LOGIN</div>,
) {
  const container = document.createElement("div");
  document.body.appendChild(container);

  const store = configureStore({
    reducer: testRootReducer,
    preloadedState,
  });

  let root: Root;
  act(() => {
    root = createRoot(container);
    root.render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={["/checkout"]}>
            <Routes>
              <Route path="/login" element={loginElement} />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <div>PAGINA CHECKOUT</div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </MemoryRouter>
        </ThemeProvider>
      </Provider>,
    );
  });

  const unmount = () => {
    act(() => {
      root.unmount();
    });
    container.remove();
  };

  return { container, store, unmount };
}

// ===================================================================

describe("ProtectedRoute", () => {
  let container: HTMLDivElement;
  let unmount: () => void;

  afterEach(() => {
    unmount();
  });

  test("redirige a /login si el usuario no está autenticado", () => {
    ({ container, unmount } = renderProtectedRoute(unauthState));

    expect(container.textContent).toContain("PAGINA LOGIN");
    expect(container.textContent).not.toContain("PAGINA CHECKOUT");
  });

  test("renderiza los children si el usuario está autenticado", () => {
    ({ container, unmount } = renderProtectedRoute(authState));

    expect(container.textContent).toContain("PAGINA CHECKOUT");
    expect(container.textContent).not.toContain("PAGINA LOGIN");
  });

  test("pasa { from: '/checkout' } en el state al redirigir a /login", () => {
    let capturedState: unknown = null;

    // Componente que captura el location.state al montarse en /login
    function LoginCapture() {
      const location = useLocation();
      useEffect(() => {
        capturedState = location.state;
      });
      return <div>PAGINA LOGIN</div>;
    }

    ({ container, unmount } = renderProtectedRoute(
      unauthState,
      <LoginCapture />,
    ));

    expect(capturedState).toEqual({ from: "/checkout" });
  });
});
