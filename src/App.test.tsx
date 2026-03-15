import { renderWithProviders, queryByText } from "./test/test-utils";
import App from "./App";

describe("App", () => {
  let container: HTMLDivElement;
  let unmount: () => void;

  afterEach(() => {
    unmount();
  });

  test("renders without crashing", () => {
    ({ container, unmount } = renderWithProviders(<App />));
    expect(container.innerHTML.length).toBeGreaterThan(0);
  });

  test("renders brand name in HomePage by default", () => {
    ({ container, unmount } = renderWithProviders(<App />));
    const brandName = queryByText(container, "Luxury Men");
    expect(brandName).not.toBeNull();
  });
});
