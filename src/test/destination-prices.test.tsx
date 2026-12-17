import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Destinations from "@/pages/Destinations";

vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));
vi.mock("@/components/PageSEO", () => ({ default: () => null }));

vi.stubGlobal("IntersectionObserver", class {
  observe() {}
  unobserve() {}
  disconnect() {}
});

afterEach(cleanup);

function showDestinations() {
  render(<MemoryRouter><Destinations /></MemoryRouter>);
}

describe("approved destination starting prices", () => {
  it("sets Grenada's starting price to USD 235,000", () => {
    showDestinations();
    expect(screen.getByRole("link", { name: /Caribbean Grenada/ })).toHaveTextContent("From $235,000");
  });

  it("sets Dominica's starting price to USD 200,000", () => {
    showDestinations();
    expect(screen.getByRole("link", { name: /Caribbean Dominica/ })).toHaveTextContent("From $200,000");
  });

  it("sets Portugal's starting price to EUR 250,000", () => {
    showDestinations();
    expect(screen.getByRole("link", { name: /Europe Portugal/ })).toHaveTextContent("From €250,000");
  });

  it("sets the Caribbean regional investment threshold to USD 200,000", () => {
    showDestinations();
    expect(screen.getByText(/investment thresholds starting at/)).toHaveTextContent("starting at USD 200,000");
  });
});