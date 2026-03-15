import {
  renderWithProviders,
  queryByText,
  click,
  typeIn,
} from "../../test/test-utils";
import LoginPage from "./LoginPage";

describe("LoginPage", () => {
  const initialState = {
    auth: { isAuthenticated: false, user: null },
    products: { items: [] },
    cart: { items: [] },
    checkout: { order: null },
    order: { orders: [] },
  };

  let container: HTMLDivElement;
  let store: ReturnType<typeof renderWithProviders>["store"];
  let unmount: () => void;

  afterEach(() => {
    unmount();
  });

  test("renderiza el formulario de login", () => {
    ({ container, store, unmount } = renderWithProviders(
      <LoginPage />,
      initialState,
    ));

    expect(queryByText(container, "LUXURY MEN")).not.toBeNull();
    expect(queryByText(container, "Ingresar")).not.toBeNull();
  });

  test("muestra error con credenciales incorrectas", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <LoginPage />,
      initialState,
    ));

    const emailInput = container.querySelector(
      'input[type="email"]',
    ) as HTMLInputElement;
    const passwordInput = container.querySelector(
      'input[type="password"]',
    ) as HTMLInputElement;

    await typeIn(emailInput, "wrong@email.com");
    await typeIn(passwordInput, "wrongpassword");

    const submitBtn = queryByText(container, "Ingresar");
    await click(submitBtn!);

    expect(container.textContent).toContain("Correo o contraseña incorrectos.");
    expect(store.getState().auth.isAuthenticated).toBe(false);
  });

  test("hace login exitoso con credenciales correctas", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <LoginPage />,
      initialState,
    ));

    const emailInput = container.querySelector(
      'input[type="email"]',
    ) as HTMLInputElement;
    const passwordInput = container.querySelector(
      'input[type="password"]',
    ) as HTMLInputElement;

    await typeIn(emailInput, "usuario@luxurymen.com");
    await typeIn(passwordInput, "123456");

    const submitBtn = queryByText(container, "Ingresar");
    await click(submitBtn!);

    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(store.getState().auth.user?.email).toBe("usuario@luxurymen.com");
  });

  test("toggle muestra y oculta la contraseña", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <LoginPage />,
      initialState,
    ));

    // Al inicio el input es de tipo password
    const passwordInput = container.querySelector(
      'input[placeholder="••••••••"]',
    ) as HTMLInputElement;
    expect(passwordInput.type).toBe("password");

    // Buscar el botón que contiene el icono "visibility"
    const buttons = Array.from(container.querySelectorAll("button"));
    const toggleBtn =
      buttons.find((btn) => {
        const icon = btn.querySelector(".material-symbols-outlined");
        return icon?.textContent?.includes("visibility");
      }) ?? null;

    expect(toggleBtn).not.toBeNull();
    await click(toggleBtn!);

    // Después del click el tipo debe ser "text"
    expect(passwordInput.type).toBe("text");
  });
});
