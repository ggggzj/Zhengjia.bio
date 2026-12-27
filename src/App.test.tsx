import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
test("all projects and resume are directly accessible", () => {
  render(<App />);
  for (const name of ["BingoCareer", "CoffeeCompass", "Tipplers", "Résumé"])
    expect(screen.getByRole("link", { name })).toHaveAttribute("href");
  fireEvent.click(screen.getAllByText("How I built it")[0]);
  expect(screen.getByText(/694 to 153/)).toBeVisible();
});
