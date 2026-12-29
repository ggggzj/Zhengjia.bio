import { fireEvent, render, screen, within } from "@testing-library/react";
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

test("the first screen highlights recent roles, featured projects and the résumé", async () => {
  render(<App />);
  expect(document.title).toBe("Christine Guo — Software Engineer");
  expect(
    screen.getByRole("link", { name: "Christine Guo home" }),
  ).toHaveTextContent("christine — zsh");
  expect(screen.getByText(/USC MSCS ’26/)).toBeVisible();
  expect(screen.getByText(/Seeking 2027 full-time roles/)).toBeVisible();
  for (const name of ["SolaView", "GenseeAI", "BingoCareer", "CoffeeCompass"]) {
    expect(screen.getByRole("link", { name })).toHaveAttribute(
      "href",
      "#" + name.toLowerCase(),
    );
  }
  expect(screen.getByText(/50% fewer repeat map calls/)).toBeVisible();
  expect(screen.getByText(/30,000 posts analyzed/)).toBeVisible();
  expect(screen.getByText("120+ users")).toBeVisible();
  expect(screen.getByText("p95 < 250 ms")).toBeVisible();
  expect(
    screen.queryByRole("link", { name: "Tipplers" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /résumé/i })).toHaveAttribute(
    "href",
    "#resume",
  );
  fireEvent.click(screen.getByRole("link", { name: "BingoCareer" }));
  const table = await screen.findByRole("table", { name: /268 hand-labeled/ });
  expect(within(table).getByRole("row", { name: "Rules 2 11" })).toBeVisible();
  expect(
    within(table).getByRole("row", { name: "Qwen 2.5 7B 16 1" }),
  ).toBeVisible();
  fireEvent.click(await screen.findByText("How I built it"));
  expect(screen.getByText(/694 to 153/)).toBeVisible();
  expect(screen.getByRole("link", { name: "Website" })).toHaveAttribute(
    "href",
    "https://bingocareer.com/",
  );
});

test("the complete directories and home are reachable by link and by command", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "View all projects" }));
  expect(await screen.findByRole("link", { name: "Tipplers" })).toHaveAttribute(
    "href",
    "#tipplers",
  );
  expect(
    screen.getByRole("link", { name: "Image Compression" }),
  ).toHaveAttribute("href", "#compression");
  fireEvent.click(screen.getByRole("link", { name: "Back to home" }));
  fireEvent.click(
    await screen.findByRole("link", { name: "View all experience" }),
  );
  expect(
    await screen.findByRole("link", { name: "Holiday Sunshine" }),
  ).toBeVisible();
  command("ls projects/");
  expect(await screen.findByRole("link", { name: "Tipplers" })).toBeVisible();
  command("whoami");
  expect(
    await screen.findByRole("link", { name: "View all projects" }),
  ).toBeVisible();
});

test("project demos reveal evidence, bilingual filtering and image comparisons", async () => {
  const show = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  try {
    render(<App />);
    command("bingo");
    fireEvent.click(await screen.findByText("Try sample posts"));
    expect(screen.getByText(/Review both statements/)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Legal notice"));
    expect(
      screen.getByText("Visa sponsorship unspecified"),
    ).toBeInTheDocument();
    command("coffee");
    fireEvent.click(await screen.findByText("Try bilingual search"));
    const search = screen.getByLabelText("Search cafés in English or Chinese");
    expect(screen.getByText("2 matches")).toBeInTheDocument();
    for (const value of ["户外，有无线网络", "outdoor with wifi"]) {
      fireEvent.change(search, { target: { value } });
      expect(screen.getByText("1 match")).toBeInTheDocument();
      expect(screen.getByText("West Patio")).toBeInTheDocument();
    }
    command("image compression");
    fireEvent.click(await screen.findByText("Compare images"));
    const range = screen.getByLabelText("Compare JPEG and restored image");
    fireEvent.change(range, { target: { value: "23" } });
    expect(range).toHaveAttribute("aria-valuetext", "23% JPEG, 77% restored");
  } finally {
    HTMLDialogElement.prototype.showModal = show;
  }
});

test("the contact link and copy button use the same email address", async () => {
  const email = "christineguo610@gmail.com";
  const writeText = jest.fn().mockResolvedValue(undefined);
  const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  try {
    render(<App />);
    command("email");
    expect(await screen.findByRole("link", { name: email })).toHaveAttribute(
      "href",
      "mailto:" + email,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy email" }));
    expect(await screen.findByText("Copied")).toBeVisible();
    expect(writeText).toHaveBeenCalledWith(email);
  } finally {
    if (original) Object.defineProperty(navigator, "clipboard", original);
    else Reflect.deleteProperty(navigator, "clipboard");
  }
});

test("the home stack links to skills and examples of work", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Python · TypeScript/ }));
  expect(await screen.findByText("ls skills/")).toBeVisible();
  expect(screen.getByText(/pgvector · LLM evaluation/)).toBeVisible();
  expect(screen.getByText(/AWS · Docker · Kubernetes/)).toBeVisible();
  for (const name of ["BingoCareer", "SolaView", "GenseeAI"]) {
    expect(screen.getByRole("link", { name })).toHaveAttribute(
      "href",
      "#" + name.toLowerCase(),
    );
  }
  command("stack");
  expect(await screen.findByRole("link", { name: "about me" })).toBeVisible();
  expect(screen.getByText(/TypeScript · React · Flutter/)).toBeVisible();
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
    screen.getByRole("button", { name: "Try bilingual search" }),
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
