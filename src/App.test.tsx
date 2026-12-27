import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows project evidence and a resume link", () => {
  render(<App />);
  expect(screen.getByText(/8,607 listings/)).toBeVisible();
  expect(screen.getByText("Résumé")).toHaveAttribute(
    "href",
    expect.stringContaining("Zhengjia-Guo.pdf"),
  );
});
