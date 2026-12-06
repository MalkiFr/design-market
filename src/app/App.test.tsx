import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders the shared shell and exact hero at the home route", async () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    expect(
      screen.getByRole("link", { name: "design market." }),
    ).toBeInTheDocument();
    expect(screen.getByText("המרחב שלי")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "השראה. עיצוב. בקליק.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("אתם בוחרים את העיצוב. אנחנו מוצאים את הפריטים."),
    ).toBeInTheDocument();
    expect(await screen.findByText("מה מעצבים היום?")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "ניווט ראשי" }),
    ).toBeInTheDocument();
    expect(screen.getByText("עיצוב חדש")).toBeInTheDocument();
  });

  it("renders the shared shell at the workspace route", async () => {
    window.history.pushState({}, "", "/design/living-room");
    render(<App />);
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "איזה עיצוב אהבתם?",
      }),
    ).toBeInTheDocument();
  });

  it("returns to the latest selected conversation without losing its state", async () => {
    window.history.pushState({}, "", "/design/living-room");
    const user = userEvent.setup();
    render(<App />);
    expect(
      screen.getByRole("button", { name: "יצירת מרחב אישי" }),
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "עיצוב הבית" })).toBeDisabled();
    const pins = await screen.findAllByRole("button", {
      name: /אני רוצה עיצוב כזה:/,
    });
    const firstPin = pins[0];
    if (!firstPin) throw new Error("Expected a pin");
    await user.click(firstPin);
    const sessionPath = window.location.pathname;
    expect(sessionPath).toMatch(/^\/chat\//);
    expect(screen.getByRole("region", { name: "השראה שנבחרה" })).toBeVisible();
    await user.click(screen.getByRole("link", { name: "מרחבי השראה" }));
    expect(window.location.pathname).toBe("/");
    await user.click(screen.getByRole("link", { name: "עיצוב הבית" }));
    expect(window.location.pathname).toBe(sessionPath);
    expect(screen.getByRole("region", { name: "השראה שנבחרה" })).toBeVisible();
    expect(
      screen.getByRole("button", { name: "כן, חיפוש פריטים" }),
    ).toBeVisible();
  });

  it("uses RTL document configuration", () => {
    render(<App />);
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("he");
  });
});
