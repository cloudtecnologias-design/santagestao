import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site-content";

const navigation = [
  ["Início", "#inicio"],
  ["Serviços", "#servicos"],
  ["Sobre nós", "#sobre"],
  ["Treinamento", "#treinamento"],
  ["Conteúdos", "/conteudos/"],
  ["Oportunidades", "#oportunidades"],
  ["Centro Quantec", "https://centroquantec.com.br/"],
  ["Perguntas frequentes", "#perguntas-frequentes"],
] as const;

export function SiteLayout({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const hrefFor = (href: string) => (!home && href.startsWith("#") ? `/${href}` : href);
  const links = (mobile: boolean) =>
    navigation.map(([label, href]) => {
      const external = href.startsWith("https://");
      return (
        <a
          key={href}
          href={hrefFor(href)}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={() => setOpen(false)}
          className={
            mobile
              ? "flex min-h-11 items-center gap-1 rounded-md px-3 hover:bg-primary-foreground/10"
              : "flex items-center gap-1 transition hover:text-accent"
          }
        >
          {label}
          {external && <ArrowUpRight className="size-3" aria-hidden="true" />}
        </a>
      );
    });

  return (
    <div className="font-sans">
      <a className="skip-link" href="#conteudo-principal">
        Ir para o conteúdo
      </a>
      <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
          <a href={hrefFor("#inicio")} className="shrink-0 font-display text-2xl tracking-tight">
            Santa <span className="text-accent">Gestão</span>
          </a>
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-4 text-xs font-semibold xl:flex"
          >
            {links(false)}
          </nav>
          <a
            href={hrefFor("#contato")}
            className="hidden shrink-0 rounded-lg bg-accent px-4 py-3 text-sm font-bold text-accent-foreground transition hover:brightness-110 xl:inline-flex"
          >
            Contato
          </a>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md border border-primary-foreground/25 xl:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          hidden={!open}
          className="max-h-[75dvh] overflow-y-auto border-t border-primary-foreground/10 px-5 py-3 xl:hidden"
        >
          {links(true)}
          <a
            onClick={() => setOpen(false)}
            href={hrefFor("#contato")}
            className="mt-2 flex min-h-11 items-center justify-center rounded-md bg-accent font-bold text-accent-foreground"
          >
            Contato
          </a>
        </nav>
      </header>
      <main id="conteudo-principal" tabIndex={-1}>
        {children}
      </main>
      <footer className="bg-primary py-10 text-sm text-primary-foreground/85">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="/#inicio" className="font-display text-2xl text-primary-foreground">
              Santa <span className="text-accent">Gestão</span>
            </a>
            <p className="mt-3">Consultoria empresarial e treinamento em gestão de custos.</p>
            <p className="mt-4">© 2027 Santa Gestão</p>
          </div>
          <nav aria-label="Links do rodapé" className="flex flex-col items-start gap-3">
            <a href="/#servicos" className="hover:text-accent">
              Serviços
            </a>
            <a href="/conteudos/" className="hover:text-accent">
              Conteúdos
            </a>
            <a href="/#perguntas-frequentes" className="hover:text-accent">
              Perguntas frequentes
            </a>
            <a
              href="https://centroquantec.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              Centro Quantec
            </a>
          </nav>
          <div>
            <p className="font-bold text-primary-foreground">Contato</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-block break-all hover:text-accent"
            >
              {CONTACT_EMAIL}
            </a>
            <p>
              <a href="/#privacidade" className="mt-3 inline-block hover:text-accent">
                Privacidade e contato
              </a>
            </p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl border-t border-primary-foreground/15 px-6 pt-6 text-center">
          <a
            href="https://www.vipart.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            Vip Art © 2026 Todos os direitos reservados.
          </a>
        </p>
      </footer>
    </div>
  );
}
