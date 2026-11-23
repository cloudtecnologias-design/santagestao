import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

describe("Site header and footer", () => {
  it("offers Centro Quantec in the menu pointing at its own site", () => {
    const { container } = render(<Index />);
    const header = container.querySelector("header") as HTMLElement;

    const link = within(header).getByRole("link", { name: "Centro Quantec" });
    expect(link).toHaveAttribute("href", "https://centroquantec.com.br/");
  });

  it("closes the footer with the Vip Art copyright line linking to Vip Art", () => {
    const { container } = render(<Index />);
    const footer = container.querySelector("footer") as HTMLElement;

    const link = within(footer).getByRole("link", {
      name: "Vip Art © 2026 Todos os direitos reservados.",
    });
    expect(link).toHaveAttribute("href", "https://www.vipart.com.br");
  });

  it("no longer links to Instagram or Facebook", () => {
    const { container } = render(<Index />);

    expect(container.querySelector('a[href*="instagram"]')).toBeNull();
    expect(container.querySelector('a[href*="facebook"]')).toBeNull();
  });
});
