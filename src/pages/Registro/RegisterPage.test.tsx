import {
  renderWithProviders,
  queryByText,
  click,
  typeIn,
} from "../../test/test-utils";
import RegisterPage from "./RegisterPage";

describe("RegisterPage", () => {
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

  test("renderiza el formulario de registro", () => {
    ({ container, store, unmount } = renderWithProviders(
      <RegisterPage />,
      initialState,
    ));

    expect(queryByText(container, "LUXURY MEN")).not.toBeNull();
    // Verificar que el botón submit existe (no el título que también dice "Crear cuenta")
    const buttons = Array.from(container.querySelectorAll("button"));
    const submitBtn = buttons.find(
      (btn) => btn.textContent?.trim() === "Crear cuenta",
    );
    expect(submitBtn).not.toBeUndefined();
  });

  test("muestra error si los campos están vacíos", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <RegisterPage />,
      initialState,
    ));

    // Click en "Crear cuenta" sin llenar ningún campo
    const buttons = Array.from(container.querySelectorAll("button"));
    const submitBtn =
      buttons.find((btn) => btn.textContent?.trim() === "Crear cuenta") ?? null;

    await click(submitBtn!);

    expect(container.textContent).toContain("Completa todos los campos.");
    expect(store.getState().auth.isAuthenticated).toBe(false);
  });

  test("muestra error si las contraseñas no coinciden", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <RegisterPage />,
      initialState,
    ));

    const nameInput = container.querySelector(
      'input[placeholder="John Doe"]',
    ) as HTMLInputElement;
    const emailInput = container.querySelector(
      'input[type="email"]',
    ) as HTMLInputElement;
    // Los dos inputs de contraseña tienen el mismo placeholder "••••••••"
    const passwordInputs = Array.from(
      container.querySelectorAll('input[placeholder="••••••••"]'),
    ) as HTMLInputElement[];

    await typeIn(nameInput, "Test User");
    await typeIn(emailInput, "test@email.com");
    await typeIn(passwordInputs[0], "123456");
    await typeIn(passwordInputs[1], "654321"); // diferente

    const buttons = Array.from(container.querySelectorAll("button"));
    const submitBtn =
      buttons.find((btn) => btn.textContent?.trim() === "Crear cuenta") ?? null;

    await click(submitBtn!);

    expect(container.textContent).toContain("Las contraseñas no coinciden.");
    expect(store.getState().auth.isAuthenticated).toBe(false);
  });

  test("registro exitoso con todos los campos correctos", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <RegisterPage />,
      initialState,
    ));

    const nameInput = container.querySelector(
      'input[placeholder="John Doe"]',
    ) as HTMLInputElement;
    const emailInput = container.querySelector(
      'input[type="email"]',
    ) as HTMLInputElement;
    const passwordInputs = Array.from(
      container.querySelectorAll('input[placeholder="••••••••"]'),
    ) as HTMLInputElement[];

    await typeIn(nameInput, "Test User");
    await typeIn(emailInput, "test@email.com");
    await typeIn(passwordInputs[0], "123456");
    await typeIn(passwordInputs[1], "123456"); // coinciden

    const buttons = Array.from(container.querySelectorAll("button"));
    const submitBtn =
      buttons.find((btn) => btn.textContent?.trim() === "Crear cuenta") ?? null;

    await click(submitBtn!);

    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(store.getState().auth.user?.name).toBe("Test User");
  });

  test("toggle muestra y oculta la contraseña", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <RegisterPage />,
      initialState,
    ));

    // Primer input de password (contraseña)
    const passwordInput = container.querySelector(
      'input[placeholder="••••••••"]',
    ) as HTMLInputElement;
    expect(passwordInput.type).toBe("password");

    // Buscar el primer botón con el icono "visibility"
    const buttons = Array.from(container.querySelectorAll("button"));
    const toggleBtn =
      buttons.find((btn) => {
        const icon = btn.querySelector(".material-symbols-outlined");
        return icon?.textContent?.includes("visibility");
      }) ?? null;

    expect(toggleBtn).not.toBeNull();
    await click(toggleBtn!);

    expect(passwordInput.type).toBe("text");
  });
});
