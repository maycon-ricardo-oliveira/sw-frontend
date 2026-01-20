import { renderHook, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { useDetails } from "../hooks/useDetails";
import * as api from "../api/api";
import * as cache from "../cache/detailsCache";

describe("useDetails cache behavior", () => {
  const mockDetails = {
    id: "1",
    name: "Luke Skywalker",
  };

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns cached data and avoids API call", async () => {
    vi.spyOn(cache, "getDetailsCache").mockReturnValue(mockDetails as any);
    const apiSpy = vi
      .spyOn(api, "getDetails")
      .mockResolvedValue(mockDetails as any);

    const { result } = renderHook(() =>
      useDetails("people", "1")
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(apiSpy).not.toHaveBeenCalled();
    expect(result.current.data).toEqual(mockDetails);
  });

  it("calls API and caches when cache is empty", async () => {
    vi.spyOn(cache, "getDetailsCache").mockReturnValue(null);
    const setCacheSpy = vi
      .spyOn(cache, "setDetailsCache")
      .mockImplementation(() => {});

    vi.spyOn(api, "getDetails").mockResolvedValue(mockDetails as any);

    const { result } = renderHook(() =>
      useDetails("people", "1")
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(setCacheSpy).toHaveBeenCalledWith(
      "people:1",
      mockDetails
    );
    expect(result.current.data).toEqual(mockDetails);
  });
});
