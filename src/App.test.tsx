import { fireEvent, render, screen } from "@testing-library/react";
import { parseCommand, promptFor, sections } from "./commands";
import { projects, internships } from "./content";
import App from "./App";

beforeEach(() => {
  window.history.replaceState({}, "", "/");
  localStorage.clear();
});

function command(text: string) {
  const input = screen.getByRole("textbox", { name: "Portfolio command" });
  fireEvent.change(input, { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Run command" }));
  return input;
}

test("the first screen links to the projects and the local résumé", async () => {
  render(<App />);
  expect(document.title).toBe("Christine Guo — Software Engineer");
  expect(
    screen.getByRole("link", { name: "Christine Guo home" }),
  ).toHaveTextContent("christine — zsh");
  for (const name of [
    "BingoCareer",
    "CoffeeCompass",
    "Compression",
    "Tipplers",
  ]) {
    expect(screen.getByRole("link", { name })).toHaveAttribute(
      "href",
      "#" + name.toLowerCase(),
    );
  }
  expect(screen.getByRole("link", { name: /résumé/i })).toHaveAttribute(
    "href",
    "#resume",
  );
  fireEvent.click(screen.getByRole("link", { name: "BingoCareer" }));
  fireEvent.click(await screen.findByText("How I built it"));
  expect(screen.getByText(/694 to 153/)).toBeVisible();
  expect(screen.getByRole("link", { name: "Website" })).toHaveAttribute(
    "href",
    "https://bingocareer.com/",
  );
});

test("USC Sandbox opens its own campus preview and links to the live activities", async () => {
  render(<App />);
  const sandbox = screen.getByRole("link", { name: "USC Sandbox" });
  expect(sandbox).toHaveAttribute("href", "#trojanwalk");
  fireEvent.click(sandbox);
  const tour = await screen.findByRole("link", { name: "Explore campus" });
  expect(document.title).toBe(
    "USC Sandbox · Christine Guo — Software Engineer",
  );
  expect(tour).toHaveAttribute("href", "https://trojanwalk.web.app/");
  expect(tour).toHaveAttribute("target", "_blank");
  expect(screen.getByRole("link", { name: "Game day" })).toHaveAttribute(
    "href",
    "https://trojanwalk.web.app/?activity=gameday",
  );
  expect(
    screen.getByRole("link", { name: "Find a seat in Leavey" }),
  ).toHaveAttribute("href", "https://trojanwalk.web.app/?activity=leavey");
  expect(
    screen.getByAltText(/USC Sandbox — University Park Campus/),
  ).toHaveAttribute("src", expect.stringMatching(/work\/usc-sandbox\.jpg$/));
  expect(parseCommand("USC Sandbox")).toBe("trojanwalk");
  expect(parseCommand("cd sandbox")).toBe("trojanwalk");
});

test("direct URLs, navigation and command history share the same view", async () => {
  window.history.replaceState({}, "", "/#coffeecompass");
  render(<App />);
  expect(
    screen.getByRole("button", { name: "Try CoffeeCompass sample filters" }),
  ).toBeVisible();
  const input = command("ls experience/");
  fireEvent.click(await screen.findByRole("link", { name: "GenseeAI" }));
  expect(await screen.findByText(/1.16 million/)).toBeVisible();
  command("cd ..");
  expect(await screen.findByRole("link", { name: "SolaView" })).toBeVisible();
  fireEvent.keyDown(input, { key: "ArrowUp" });
  expect(input).toHaveValue("cd ..");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(
    await screen.findByRole("link", { name: "BingoCareer" }),
  ).toBeVisible();
});

test("unsupported input, help and clear are recoverable", async () => {
  render(<App />);
  command("unknown");
  expect(screen.getByRole("status")).toHaveTextContent("Unknown command");
  command("help");
  expect(
    await screen.findByRole("heading", { name: "Commands" }),
  ).toBeVisible();
  command("clear");
  expect(await screen.findByText("Type home to return")).toBeVisible();
  command("home");
  expect(
    await screen.findByRole("heading", { name: "Christine Guo" }),
  ).toBeVisible();
});

test("the theme switch and typed commands change the same preference", () => {
  render(<App />);
  command("dark");
  expect(localStorage.getItem("portfolio-theme")).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: "Use light glass" }));
  expect(localStorage.getItem("portfolio-theme")).toBe("light");
});

test("all visible command prompts round trip and paths are limited to the portfolio", () => {
  const pages = { ...projects, ...internships, ...sections };
  for (const id of Object.keys(pages) as (keyof typeof pages)[]) {
    expect(parseCommand(promptFor(id))).toBe(id);
  }
  expect(parseCommand(" cd ~/projects/CoffeeCompass/ ")).toBe("coffeecompass");
  expect(parseCommand("WINDOW")).toBe("about");
  expect(parseCommand("cat ../../outside")).toBeNull();
  expect(parseCommand("constructor")).toBeNull();
});

test("both role-specific PDF links are reachable from the footer", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /résumé/i }));
  expect(
    await screen.findByRole("link", { name: /AI Engineer/ }),
  ).toHaveAttribute("href", expect.stringMatching(/Zhengjia-Guo\.pdf$/));
  expect(
    screen.getByRole("link", { name: /Software Engineer/ }),
  ).toHaveAttribute("href", expect.stringMatching(/Zhengjia-Guo-SDE\.pdf$/));
});
