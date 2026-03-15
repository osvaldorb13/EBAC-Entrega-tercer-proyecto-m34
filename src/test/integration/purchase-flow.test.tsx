import { renderWithProviders, queryByText, click, typeIn } from "../test-utils";
import App from "../../App";

describe("Flujo de compra completo", () => {
  let container: HTMLDivElement;
  let store: ReturnType<typeof renderWithProviders>["store"];
  let unmount: () => void;

  afterEach(() => {
    unmount();
  });

  test("compra completa desde home hasta confirmación", async () => {
    ({ container, store, unmount } = renderWithProviders(<App />, {
      auth: { isAuthenticated: true, user: { email: "usuario@luxurymen.com", name: "Usuario" } },
    }));

    // ============================
    // PASO 1: Verificar que estamos en HomePage
    // ============================
    expect(queryByText(container, "Luxury Men")).not.toBeNull();
    expect(queryByText(container, "Nueva Temporada")).not.toBeNull();

    // ============================
    // PASO 2: Agregar un producto al carrito
    // ============================
    const buttons = container.querySelectorAll("button");
    let addButton: HTMLElement | null = null;
    buttons.forEach((btn) => {
      const icon = btn.querySelector(".material-symbols-outlined");
      if (icon?.textContent?.includes("add") && !addButton) {
        addButton = btn;
      }
    });
    expect(addButton).not.toBeNull();
    await click(addButton!);

    // Verificar que el carrito tiene 1 item
    expect(store.getState().cart.items).toHaveLength(1);

    // ============================
    // PASO 3: Navegar al carrito
    // ============================
    let cartButton: HTMLElement | null = null;
    container.querySelectorAll("button").forEach((btn) => {
      const icon = btn.querySelector(".material-symbols-outlined");
      if (icon?.textContent?.includes("shopping_bag")) {
        cartButton = btn;
      }
    });
    expect(cartButton).not.toBeNull();
    await click(cartButton!);

    // Verificar que estamos en CartPage
    expect(queryByText(container, "Mi Carrito")).not.toBeNull();

    // ============================
    // PASO 4: Navegar a Checkout
    // ============================
    const checkoutBtn = queryByText(container, "Proceder al pago");
    expect(checkoutBtn).not.toBeNull();
    await click(checkoutBtn!);

    // Verificar que estamos en CheckoutPage
    expect(queryByText(container, "Checkout")).not.toBeNull();

    // ============================
    // PASO 5: Completar formulario de envío
    // ============================
    const inputs = container.querySelectorAll("input");
    const inputsByPlaceholder: Record<string, HTMLInputElement> = {};
    inputs.forEach((input) => {
      if (input.placeholder) {
        inputsByPlaceholder[input.placeholder] = input;
      }
    });

    await typeIn(inputsByPlaceholder["Alexander Sterling"], "Test User");
    await typeIn(inputsByPlaceholder["14 Savile Row"], "123 Test St");
    await typeIn(inputsByPlaceholder["London"], "Test City");
    await typeIn(inputsByPlaceholder["Greater London"], "Test State");
    await typeIn(inputsByPlaceholder["W1S 3JN"], "12345");
    await typeIn(inputsByPlaceholder["United Kingdom"], "Test Country");

    // ============================
    // PASO 6: Completar formulario de pago
    // ============================
    await typeIn(
      inputsByPlaceholder["#### #### #### ####"],
      "4242424242424242",
    );
    await typeIn(inputsByPlaceholder["ALEXANDER STERLING"], "Test User");
    await typeIn(inputsByPlaceholder["MM/YY"], "12/25");
    await typeIn(inputsByPlaceholder["***"], "123");

    // ============================
    // PASO 7: Confirmar compra
    // ============================
    const confirmBtn = queryByText(container, "Confirmar compra");
    expect(confirmBtn).not.toBeNull();
    await click(confirmBtn!);

    // ============================
    // PASO 8: Verificar que estamos en ConfirmationPage
    // ============================
    expect(queryByText(container, "¡Gracias por tu compra!")).not.toBeNull();

    // Verificar estado del store
    const checkoutState = store.getState().checkout;
    expect(checkoutState.order).not.toBeNull();
    expect(checkoutState.order?.number).toMatch(/^ORD-\d{5}$/);

    const orderState = store.getState().order;
    expect(orderState.orders).toHaveLength(1);

    // Verificar que el carrito se limpió
    expect(store.getState().cart.items).toHaveLength(0);
  });
});
