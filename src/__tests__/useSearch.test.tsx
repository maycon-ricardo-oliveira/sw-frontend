import { renderHook, act } from "@testing-library/react";
import { useSearch } from "../hooks/useSearch";
import * as api from "../api/api";
import * as cache from "../cache/searchCache";
import { vi, describe, it, expect, beforeEach } from "vitest";

describe("useSearch cache behavior", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("uses cache and avoids API call on repeated search", async () => {
    const cachedResult = [{ id: "1", name: "Luke Skywalker" }];

    // 1️⃣ Cache HIT
    vi.spyOn(cache, "getSearchCache").mockReturnValue(cachedResult);
    vi.spyOn(cache, "setSearchCache").mockImplementation(() => {});

    // 2️⃣ API mock (não deve ser chamado)
    const apiSpy = vi
      .spyOn(api, "searchItems")
      .mockResolvedValue(cachedResult);

    // 3️⃣ Renderiza o hook corretamente
    const { result } = renderHook(() => useSearch());

    // 4️⃣ Define estado
    act(() => {
      result.current.setTerm("luke");
    });

    // 5️⃣ Executa busca
    await act(async () => {
      await result.current.handleSearch();
    });

    // ✅ Assertions
    expect(apiSpy).not.toHaveBeenCalled();
    expect(result.current.results).toEqual(cachedResult);
  });
});
