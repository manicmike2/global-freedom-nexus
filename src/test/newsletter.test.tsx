import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NewsletterSignup from "@/components/NewsletterSignup";

describe("email-only newsletter requests", () => {
  it("opens an email addressed to the owner instead of submitting a form", () => {
    const { container } = render(<NewsletterSignup />);
    expect(screen.getByRole("link", { name: "contact@globalfreedomcapital.com" })).toHaveAttribute(
      "href", "mailto:contact@globalfreedomcapital.com?subject=Newsletter%20signup"
    );
    expect(container.querySelector("form")).toBeNull();
  });
});
