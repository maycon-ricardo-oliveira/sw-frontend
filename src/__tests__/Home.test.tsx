import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import * as api from "../api/api";

vi.mock("../api/api", () => ({
  searchItems: vi.fn(),
}));

const renderHome = () =>
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );

describe("Home page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders search input and disabled button initially", () => {
    renderHome();

    const input = screen.getByPlaceholderText(
      /chewbacca|yoda|boba fett/i
    );
    const button = screen.getByRole("button", { name: /search/i });

    expect(input).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  it("enables search button when user types a term", () => {
    renderHome();

    const input = screen.getByPlaceholderText(
      /chewbacca|yoda|boba fett/i
    );
    const button = screen.getByRole("button", { name: /search/i });

    fireEvent.change(input, { target: { value: "luke" } });

    expect(button).not.toBeDisabled();
  });

  it("calls search API only once when clicking search", async () => {
    (api.searchItems as any).mockResolvedValueOnce([
      { id: "1", name: "Luke Skywalker" },
    ]);

    renderHome();

    const input = screen.getByPlaceholderText(
      /chewbacca|yoda|boba fett/i
    );
    const button = screen.getByRole("button", { name: /search/i });

    fireEvent.change(input, { target: { value: "luke" } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(api.searchItems).toHaveBeenCalledTimes(1);
    });

    expect(api.searchItems).toHaveBeenCalledWith("people", "luke");
  });

  it("renders results after search", async () => {
    (api.searchItems as any).mockResolvedValueOnce([
      { id: "1", name: "Luke Skywalker" },
    ]);

    renderHome();

    fireEvent.change(
      screen.getByPlaceholderText(/chewbacca|yoda|boba fett/i),
      { target: { value: "luke" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: /search/i })
    );

    expect(
      await screen.findByText("Luke Skywalker")
    ).toBeInTheDocument();
  });
});
