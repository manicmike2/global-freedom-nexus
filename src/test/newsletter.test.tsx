import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import NewsletterSignup from "@/components/NewsletterSignup";

const invoke = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client.ts", () => ({ supabase: { functions: { invoke } } }));

const subscribe = () => {
  render(<NewsletterSignup />);
  fireEvent.change(screen.getByRole("textbox", { name: "Your email address" }), { target: { value: "jane@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
};

describe("newsletter signup", () => {
  beforeEach(() => invoke.mockReset());

  it("sends the address to the owner and thanks the visitor", async () => {
    invoke.mockResolvedValue({ error: null });
    subscribe();
    expect(await screen.findByText(/Thank you for subscribing/)).toBeInTheDocument();
    expect(invoke).toHaveBeenCalledWith("send-newsletter-signup", { body: { email: "jane@example.com", website: "" } });
  });

  it("never thanks the visitor when the signup was not delivered", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    invoke.mockResolvedValue({ error: new Error("down") });
    subscribe();
    expect(await screen.findByText(/could not add your address/)).toBeInTheDocument();
    expect(screen.queryByText(/Thank you/)).toBeNull();
    expect(screen.getByRole("textbox", { name: "Your email address" })).toHaveValue("jane@example.com");
  });
});
