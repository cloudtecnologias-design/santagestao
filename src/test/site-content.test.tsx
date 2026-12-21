import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";
import { ServicePage } from "@/components/service-page";
import { services, servicePath } from "@/lib/site-content";

describe("Santa Gestão: serviços e contato", () => {
  it("oferece um caminho para os quatro serviços e o formulário", () => {
    const { container } = render(<Index />);
    const section = container.querySelector("#servicos") as HTMLElement;
    for (const service of services) {
      expect(
        within(section).getByRole("link", { name: new RegExp("^" + service.title, "i") }),
      ).toHaveAttribute("href", servicePath(service));
    }
    expect(screen.getByRole("link", { name: "Solicite uma consultoria" })).toHaveAttribute(
      "href",
      "#contato",
    );
    expect(screen.getByRole("textbox", { name: /Nome/ })).toBeRequired();
    expect(screen.getByRole("textbox", { name: /E-mail/ })).toHaveAttribute("type", "email");
    expect(screen.getByRole("textbox", { name: /Mensagem/ })).toBeRequired();
  });

  it("abre e fecha o menu mobile e fecha ao escolher um destino", () => {
    render(<Index />);
    const button = screen.getByRole("button", { name: "Abrir menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("navigation", { name: "Navegação mobile" });
    fireEvent.click(within(menu).getByRole("link", { name: "Serviços" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("apresenta o serviço e direciona o visitante ao contato oficial", () => {
    render(<ServicePage service={services[0]} />);
    expect(screen.getByRole("heading", { level: 1, name: services[0].title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Solicite uma consultoria" })).toHaveAttribute(
      "href",
      "/#contato",
    );
  });
});
