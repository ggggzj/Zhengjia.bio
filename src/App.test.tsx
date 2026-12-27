import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
test("projects, gallery, cafe filters and existing resume", () => {
  render(<App />);
  expect(screen.getByText("Résumé")).toHaveAttribute(
    "href",
    expect.stringContaining("Zhengjia-Guo.pdf"),
  );
  fireEvent.click(screen.getByRole("button", { name: "Next screenshot" }));
  expect(screen.getByRole("img")).toHaveAttribute(
    "alt",
    expect.stringContaining("Employer history"),
  );
  fireEvent.click(screen.getByRole("button", { name: "CoffeeCompass" }));
  fireEvent.click(screen.getByText("Wi-Fi"));
  expect(screen.getByText("1 match")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Tipplers" }));
  expect(screen.getByText("Open map")).toHaveAttribute(
    "href",
    expect.stringContaining("Tipplers"),
  );
});
