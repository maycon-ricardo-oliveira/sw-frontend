import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Details from "../pages/Details";
import * as useDetailsHook from "../hooks/useDetails";

vi.mock("../hooks/useDetails");

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Details Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls useDetails only once (no unnecessary recompute)", () => {
    const spy = vi
      .spyOn(useDetailsHook, "useDetails")
      .mockReturnValue({
        loading: false,
        loadingRelated: false,
        data: {
          title: "A New Hope",
          openingCrawl: "It is a period of civil war...",
          characters: [],
        },
        related: [],
      } as any);

    render(
      <MemoryRouter initialEntries={["/movie/1"]}>
        <Routes>
          <Route path="/:type/:id" element={<Details />} />
        </Routes>
      </MemoryRouter>
    );

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("renders accessible elements correctly", () => {
    vi.spyOn(useDetailsHook, "useDetails").mockReturnValue({
      loading: false,
      loadingRelated: false,
      data: {
        title: "A New Hope",
        openingCrawl: "It is a period of civil war...",
        characters: [
          {
            id: "1",
            name: "Luke Skywalker",
            url: "/people/1",
          },
        ],
      },
      related: [],
    } as any);

    render(
      <MemoryRouter initialEntries={["/movie/1"]}>
        <Routes>
          <Route path="/:type/:id" element={<Details />} />
        </Routes>
      </MemoryRouter>
    );

    // heading acessível
    expect(
      screen.getByRole("heading", { name: "A New Hope" })
    ).toBeInTheDocument();

    // botão de personagem
    expect(
      screen.getByRole("button", { name: "Luke Skywalker" })
    ).toBeInTheDocument();

    // botão voltar
    expect(
      screen.getByRole("button", { name: /back to search/i })
    ).toBeInTheDocument();
  });

  it("renders not found state when data is null", () => {
    vi.spyOn(useDetailsHook, "useDetails").mockReturnValue({
      loading: false,
      loadingRelated: false,
      data: null,
      related: [],
    } as any);

    render(
      <MemoryRouter initialEntries={["/movie/999"]}>
        <Routes>
          <Route path="/:type/:id" element={<Details />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/not found/i)).toBeInTheDocument();
  });

  it("navigates when clicking a related item", () => {
    vi.spyOn(useDetailsHook, "useDetails").mockReturnValue({
      loading: false,
      loadingRelated: false,
      data: {
        title: "A New Hope",
        openingCrawl: "It is a period of civil war...",
        characters: [
          {
            id: "1",
            name: "Luke Skywalker",
            url: "/people/1",
          },
        ],
      },
      related: [],
    } as any);

    render(
      <MemoryRouter initialEntries={["/movie/1"]}>
        <Routes>
          <Route path="/:type/:id" element={<Details />} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("Luke Skywalker"));

    expect(mockNavigate).toHaveBeenCalledWith("/people/1");
  });
});
