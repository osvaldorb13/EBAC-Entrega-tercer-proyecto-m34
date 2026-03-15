import cartReducer, {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  clearCart,
  selectCartItems,
  selectCartCount,
  selectCartTotal,
} from "./cartSlice";
import type { RootState } from "../index";

// ============================
// TESTS DE REDUCERS
// ============================
describe("cartSlice reducers", () => {
  test("estado inicial debe ser un array vacío de items", () => {
    const state = cartReducer(undefined, { type: "unknown" });
    expect(state).toEqual({ items: [] });
  });

  test("addItem agrega un producto nuevo al carrito vacío", () => {
    const newItem = {
      id: 1,
      name: "Nuit Intense",
      variant: "Fragancia 100ml",
      price: 120,
      quantity: 1,
      imageUrl: "/assets/nuit-man.avif",
    };

    const state = cartReducer({ items: [] }, addItem(newItem));

    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(newItem);
  });

  test("addItem incrementa cantidad si el producto ya existe", () => {
    const existingItem = {
      id: 1,
      name: "Nuit Intense",
      variant: "Fragancia 100ml",
      price: 120,
      quantity: 2,
      imageUrl: "/assets/nuit-man.avif",
    };

    const state = cartReducer(
      { items: [existingItem] },
      addItem({ ...existingItem, quantity: 1 }),
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(3);
  });

  test("removeItem elimina un producto del carrito", () => {
    const state = cartReducer(
      {
        items: [
          {
            id: 1,
            name: "Nuit Intense",
            variant: "Fragancia 100ml",
            price: 120,
            quantity: 1,
            imageUrl: "/assets/nuit-man.avif",
          },
        ],
      },
      removeItem(1),
    );

    expect(state.items).toHaveLength(0);
  });

  test("incrementQuantity aumenta la cantidad en 1", () => {
    const state = cartReducer(
      {
        items: [
          {
            id: 1,
            name: "Nuit Intense",
            variant: "Fragancia 100ml",
            price: 120,
            quantity: 1,
            imageUrl: "/assets/nuit-man.avif",
          },
        ],
      },
      incrementQuantity(1),
    );

    expect(state.items[0].quantity).toBe(2);
  });

  test("decrementQuantity disminuye la cantidad en 1", () => {
    const state = cartReducer(
      {
        items: [
          {
            id: 1,
            name: "Nuit Intense",
            variant: "Fragancia 100ml",
            price: 120,
            quantity: 3,
            imageUrl: "/assets/nuit-man.avif",
          },
        ],
      },
      decrementQuantity(1),
    );

    expect(state.items[0].quantity).toBe(2);
  });

  test("decrementQuantity no baja de 1 si la cantidad ya es 1", () => {
    const state = cartReducer(
      {
        items: [
          {
            id: 1,
            name: "Nuit Intense",
            variant: "Fragancia 100ml",
            price: 120,
            quantity: 1,
            imageUrl: "/assets/nuit-man.avif",
          },
        ],
      },
      decrementQuantity(1),
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  test("clearCart vacía todo el carrito", () => {
    const state = cartReducer(
      {
        items: [
          {
            id: 1,
            name: "A",
            variant: "V",
            price: 100,
            quantity: 1,
            imageUrl: "/a.jpg",
          },
          {
            id: 2,
            name: "B",
            variant: "V",
            price: 200,
            quantity: 2,
            imageUrl: "/b.jpg",
          },
        ],
      },
      clearCart(),
    );

    expect(state.items).toHaveLength(0);
  });
});

// ============================
// TESTS DE SELECTORES
// ============================
describe("cartSlice selectors", () => {
  // Estado mock completo del store (RootState)
  const mockState: RootState = {
    cart: {
      items: [
        {
          id: 1,
          name: "Item 1",
          variant: "V1",
          price: 100,
          quantity: 2,
          imageUrl: "/1.jpg",
        },
        {
          id: 2,
          name: "Item 2",
          variant: "V2",
          price: 50,
          quantity: 1,
          imageUrl: "/2.jpg",
        },
      ],
    },
    auth: { isAuthenticated: false, user: null },
    products: { items: [] },
    checkout: { order: null },
    order: { orders: [] },
  };

  test("selectCartItems devuelve los items del carrito", () => {
    const items = selectCartItems(mockState);
    expect(items).toHaveLength(2);
    expect(items[0].name).toBe("Item 1");
    expect(items[1].name).toBe("Item 2");
  });

  test("selectCartCount devuelve la cantidad total de productos", () => {
    const count = selectCartCount(mockState);
    expect(count).toBe(3); // 2 + 1
  });

  test("selectCartTotal devuelve el precio total", () => {
    const total = selectCartTotal(mockState);
    expect(total).toBe(250); // (100 * 2) + (50 * 1)
  });

  test("selectCartCount devuelve 0 con carrito vacío", () => {
    const emptyState: RootState = {
      ...mockState,
      cart: { items: [] },
    };
    expect(selectCartCount(emptyState)).toBe(0);
  });

  test("selectCartTotal devuelve 0 con carrito vacío", () => {
    const emptyState: RootState = {
      ...mockState,
      cart: { items: [] },
    };
    expect(selectCartTotal(emptyState)).toBe(0);
  });
});
