import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import ArticleBody from "@/components/ArticleBody";
import ErrorBoundary from "@/components/ErrorBoundary";
import Header from "@/components/Header";
import { toJsonLd } from "@/lib/json-ld";
import { installTranslationGuard } from "@/lib/translation-guard";
import vercel from "../../vercel.json";
import { guardDestinations, guardList, safeSlug } from "../../scripts/content-guard.mjs";

describe("article text from Sanity", () => {
  it("never turns markup in an article into live HTML", () => {
    const { container } = render(
      <ArticleBody title="T" content={'Hi <img src=x onerror="alert(1)"> <script>alert(1)</script>\n\n[x](javascript:alert(1))'} />,
    );
    expect(container.querySelector("img, script")).toBeNull();
    expect(container.querySelector("a")?.getAttribute("href") ?? "").not.toContain("javascript");
  });

  it("shows headings and bullets instead of # and * symbols, without repeating the title", () => {
    const { container } = render(<ArticleBody title="My Title" content={"# My Title\n\nIntro:\n\n* One\n* Two\n\n## Next"} />);
    expect(container.textContent).not.toMatch(/[#*]/);
    expect(container.textContent).not.toContain("My Title");
    expect(container.querySelectorAll("li")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "Next" })).toBeInTheDocument();
  });

  it("cannot break out of the structured data script", () => {
    expect(toJsonLd({ a: "</script><script>" })).not.toContain("<");
  });
});

describe("content safety net", () => {
  const quiet = () => {};

  it("keeps saved articles when Sanity suddenly returns almost nothing", () => {
    expect(guardList([], [1, 2, 3], "articles", quiet)).toEqual([1, 2, 3]);
    expect(guardList([1, 2], [1, 2, 3], "articles", quiet)).toEqual([1, 2]);
  });

  it("keeps a destination page and its picture when they vanish from Sanity", () => {
    const saved = { greece: { country: "Greece", image: "g.jpg" }, malta: { country: "Malta", image: "m.jpg" } };
    const result = guardDestinations({ greece: { country: "Greece", image: "" } }, saved, quiet);
    expect(result.greece.image).toBe("g.jpg");
    expect(result.malta).toEqual(saved.malta);
  });

  it("makes any article address safe", () => {
    expect(safeSlug("../../Évil Path")).toBe("evil-path");
  });
});

describe("browser protections", () => {
  const headers = Object.fromEntries(vercel.headers[0].headers.map((h) => [h.key, h.value]));

  it("blocks inline and unknown scripts", () => {
    const scripts = headers["Content-Security-Policy"].split("; ").find((d) => d.startsWith("script-src"));
    expect(scripts).not.toContain("unsafe");
    expect(scripts).not.toContain("*");
  });
});

describe("staying usable", () => {
  beforeAll(() => installTranslationGuard());

  it("survives a browser translator replacing text", () => {
    const View = ({ on }: { on: boolean }) => <p>{on ? "Hello" : null}<b>x</b></p>;
    const { container, rerender } = render(<View on />);
    const text = container.querySelector("p")!.firstChild!;
    const font = document.createElement("font");
    text.parentNode!.replaceChild(font, text);
    font.appendChild(text);
    expect(() => rerender(<View on={false} />)).not.toThrow();
  });

  it("shows a message instead of a blank page when something fails", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const Broken = () => { throw new Error("boom"); };
    render(<ErrorBoundary><Broken /></ErrorBoundary>);
    expect(screen.getByRole("button", { name: "Reload page" })).toBeInTheDocument();
  });

  it("closes the Resources menu with Escape and returns to its button", () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    const button = screen.getByRole("button", { name: "Resources" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(screen.getByRole("link", { name: "Blog" }), { key: "Escape" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });
});
