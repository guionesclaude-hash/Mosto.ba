import { motion, useScroll, useTransform } from "framer-motion";
import { Logo } from "@/components/Logo";
import { whatsappLink } from "@/lib/site";

const links = [
  { href: "#carta", label: "Carta" },
  { href: "#casa", label: "La casa" },
  { href: "#visitanos", label: "Visitanos" },
];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const logoHeight = useTransform(scrollY, [0, 160], [44, 32]);
  const padY = useTransform(scrollY, [0, 160], [18, 10]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <motion.div
        style={{ paddingTop: padY, paddingBottom: padY }}
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a href="#inicio" aria-label="Mosto, inicio" className="shrink-0 text-foreground">
          <motion.div style={{ height: logoHeight }} className="aspect-[228/112]">
            <Logo variant="full" className="h-full w-full" />
          </motion.div>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium tracking-[0.04em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href="#carta" className="btn btn-ghost px-4 py-2.5 md:hidden">
            Carta
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary px-4 py-2.5 sm:px-5"
          >
            Reservar
          </a>
        </div>
      </motion.div>
    </header>
  );
}
