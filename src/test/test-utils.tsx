import { act } from "react";
import type { ReactElement } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router";
import { ThemeProvider } from "styled-components";
import type { RootState } from "../store";
import authReducer from "../store/slices/authSlice";
import productsReducer from "../store/slices/productsSlice";
import cartReducer from "../store/slices/cartSlice";
import checkoutReducer from "../store/slices/checkoutSlice";
import orderReducer from "../store/slices/orderSlice";
import { theme } from "../styles/theme";

// --- Tipo para el resultado de renderWithProviders ---
interface RenderResult {
  container: HTMLDivElement;
  store: ReturnType<typeof createTestStore>;
  unmount: () => void;
}

// combineReducers tipifica el resultado como Reducer<S, A, Partial<S>>,
// lo que hace compatible el preloadedState con configureStore en RTK v2.
const testRootReducer = combineReducers({
  auth: authReducer,
  products: productsReducer,
  cart: cartReducer,
  checkout: checkoutReducer,
  order: orderReducer,
});

// --- Crea un store de Redux nuevo para cada test ---
function createTestStore(preloadedState: Partial<RootState> = {}) {
  return configureStore({
    reducer: testRootReducer,
    preloadedState,
  });
}

// --- Renderiza un componente React envuelto en todos los proveedores ---
export function renderWithProviders(
  ui: ReactElement,
  preloadedState: Partial<RootState> = {} as Partial<RootState>,
): RenderResult {
  // 1. Crear un contenedor DOM
  const container = document.createElement("div");
  document.body.appendChild(container);

  // 2. Crear store de Redux con estado inicial
  const store = createTestStore(preloadedState);

  // 3. Crear root de React y renderizar
  let root: Root;
  act(() => {
    root = createRoot(container);
    root.render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <BrowserRouter>{ui}</BrowserRouter>
        </ThemeProvider>
      </Provider>,
    );
  });

  // 4. Función para desmontar el componente después del test
  const unmount = () => {
    act(() => {
      root.unmount();
    });
    container.remove();
  };

  return { container, store, unmount };
}

// --- Helper: busca UN elemento por su contenido de texto ---
export function queryByText(
  container: HTMLElement,
  text: string,
): HTMLElement | null {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent?.trim() === text && node.parentElement) {
      return node.parentElement;
    }
  }
  return null;
}

// --- Helper: busca TODOS los elementos por su contenido de texto ---
export function queryAllByText(
  container: HTMLElement,
  text: string,
): HTMLElement[] {
  const result: HTMLElement[] = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent?.trim() === text && node.parentElement) {
      result.push(node.parentElement);
    }
  }
  return result;
}

// --- Helper: simula un click en un elemento ---
export async function click(element: HTMLElement): Promise<void> {
  await act(async () => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

// --- Helper: simula escribir en un input ---
export async function typeIn(
  input: HTMLInputElement,
  value: string,
): Promise<void> {
  const nativeSetter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  await act(async () => {
    nativeSetter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
}
