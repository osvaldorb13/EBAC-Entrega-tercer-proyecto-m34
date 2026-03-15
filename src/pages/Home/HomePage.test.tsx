import {
  renderWithProviders,
  queryByText,
  click,
} from "../../test/test-utils";
import HomePage from "./HomePage";

describe("HomePage", () => {
  const mockProducts = [
    {
      id: 1,
      name: "Test Product 1",
      category: "Test Category",
      tab: "Coleccion",
      price: 100,
      imageUrl: "/test1.jpg",
    },
    {
      id: 2,
      name: "Test Product 2",
      category: "Test Category 2",
      tab: "Fragancias",
      price: 200,
      imageUrl: "/test2.jpg",
    },
  ];

  const initialState = {
    products: { items: mockProducts },
    cart: { items: [] },
    auth: { isAuthenticated: false, user: null },
    checkout: { order: null },
    order: { orders: [] },
  };

  let container: HTMLDivElement;
  let store: ReturnType<typeof renderWithProviders>["store"];
  let unmount: () => void;

  afterEach(() => {
    unmount();
  });

  test("renderiza el nombre de la marca", () => {
    ({ container, store, unmount } = renderWithProviders(
      <HomePage />,
      initialState,
    ));

    const brand = queryByText(container, "Luxury Men");
    expect(brand).not.toBeNull();
  });

  test("renderiza los productos del store", () => {
    ({ container, store, unmount } = renderWithProviders(
      <HomePage />,
      initialState,
    ));

    const product1 = queryByText(container, "Test Product 1");
    const product2 = queryByText(container, "Test Product 2");

    expect(product1).not.toBeNull();
    expect(product2).not.toBeNull();
  });

  test("renderiza los precios de los productos", () => {
    ({ container, store, unmount } = renderWithProviders(
      <HomePage />,
      initialState,
    ));

    expect(container.textContent).toContain("$100.00");
    expect(container.textContent).toContain("$200.00");
  });

  test("agrega producto al carrito al hacer click en el botón add", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <HomePage />,
      initialState,
    ));

    // Buscar el primer botón que contenga el icono "add"
    const buttons = Array.from(container.querySelectorAll("button"));
    const addButton = buttons.find((btn) => {
      const icon = btn.querySelector(".material-symbols-outlined");
      return icon?.textContent?.includes("add");
    }) ?? null;

    expect(addButton).not.toBeNull();

    // Click en el botón
    await click(addButton!);

    // Verificar que el store tiene 1 item en el carrito
    const cartState = store.getState().cart;
    expect(cartState.items).toHaveLength(1);
    expect(cartState.items[0].id).toBe(1);
    expect(cartState.items[0].quantity).toBe(1);
  });

  test("el badge del carrito muestra la cantidad correcta", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <HomePage />,
      initialState,
    ));

    // Al inicio no debe haber badge visible (carrito vacío)
    let badge = queryByText(container, "1");
    expect(badge).toBeNull();

    // Agregar un producto
    const buttons = container.querySelectorAll("button");
    let addButton: HTMLButtonElement | null = null;
    buttons.forEach((btn) => {
      const icon = btn.querySelector(".material-symbols-outlined");
      if (icon?.textContent?.includes("add")) {
        addButton = btn;
      }
    });

    await click(addButton!);

    // Ahora el badge debe mostrar "1"
    badge = queryByText(container, "1");
    expect(badge).not.toBeNull();
  });

  test("filtra productos por categoría", async () => {
    ({ container, store, unmount } = renderWithProviders(
      <HomePage />,
      initialState,
    ));

    // Al inicio muestra todos los productos (tab "Coleccion")
    expect(queryByText(container, "Test Product 1")).not.toBeNull();
    expect(queryByText(container, "Test Product 2")).not.toBeNull();

    // Buscar el botón de "Fragancias" y hacer click
    const fraganciasBtn = queryByText(container, "Fragancias");
    expect(fraganciasBtn).not.toBeNull();
    await click(fraganciasBtn!);

    // Solo debe mostrar Product 2 (tab: "Fragancias")
    expect(queryByText(container, "Test Product 1")).toBeNull();
    expect(queryByText(container, "Test Product 2")).not.toBeNull();
  });
});
