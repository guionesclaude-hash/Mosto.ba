import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SiteHeader } from "@/components/SiteHeader";
import { site, whatsappLink } from "@/lib/site";
import albondigas from "@/assets/albondigas.jpg.asset.json";
import cava from "@/assets/cava-vinos.jpg.asset.json";
import copas from "@/assets/copas-mesa.webp.asset.json";
import empanadas from "@/assets/empanadas.jpg.asset.json";
import platos from "@/assets/platos-mesa.webp.asset.json";
import postre from "@/assets/postre-dulce-de-leche.webp.asset.json";
import tortilla from "@/assets/tortilla.jpg.asset.json";
import vidriera from "@/assets/vino-vidriera.jpg.asset.json";

const TITLE = "Mosto — Bar de vinos y platitos en Villa Ballester";
const DESCRIPTION =
  "Vinos de pequeños productores y platitos para compartir en Villa Ballester. Mirá la carta, los horarios y reservá tu mesa por WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Item = { name: string; note: string; price: string };

const platitos: Item[] = [
  { name: "Empanadas fritas", note: "De carne cortada a cuchillo, con salsa criolla", price: "$4.800" },
  { name: "Tortilla de papas", note: "Babé, con alioli y pimentón ahumado", price: "$9.500" },
  { name: "Albóndigas", note: "Crema de hierbas, cilantro, cebolla encurtida y maní", price: "$11.200" },
  { name: "Polenta crocante", note: "Hongos salteados, hojas verdes y rabanito", price: "$10.400" },
  { name: "Hummus de la casa", note: "Vegetales asados y encurtidos", price: "$8.900" },
  { name: "Dulce de leche en vaso", note: "Crema, crumble de nueces y galleta de coco", price: "$6.500" },
];

const vinos: Item[] = [
  { name: "Blanco de la semana", note: "Fresco y mineral, por copa", price: "$5.500" },
  { name: "Rosado de Malbec", note: "Mendoza, por copa", price: "$5.800" },
  { name: "Pinot Noir", note: "Patagonia, por copa", price: "$6.900" },
  { name: "Cabernet Franc", note: "Valle de Uco, por copa", price: "$7.200" },
  { name: "Naranjo", note: "Maceración con pieles, por copa", price: "$6.800" },
  { name: "Vuelo de cata", note: "Tres medias copas elegidas por la casa", price: "$12.000" },
];

const gallery = [
  { src: empanadas.url, alt: "Empanadas fritas con salsa criolla y una copa de vino blanco" },
  { src: tortilla.url, alt: "Tortilla de papas con alioli junto a botellas de vino" },
  { src: albondigas.url, alt: "Albóndigas con cilantro, cebolla encurtida y maní" },
  { src: postre.url, alt: "Postre de dulce de leche en vaso con galleta" },
];

function MenuList({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h3 className="border-b border-border pb-4 text-3xl text-accent">{title}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item.name}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 border-b border-border py-5"
          >
            <div className="min-w-0">
              <h4 className="text-base text-foreground">{item.name}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
            </div>
            <span className="shrink-0 text-base font-medium text-foreground tabular-nums">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Index() {
  return (
    <div id="inicio" className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: "var(--gradient-wine)" }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:py-24">
            <div>
              <p className="eyebrow">{site.tagline} · Villa Ballester</p>
              <h1 className="mt-6 text-5xl text-foreground sm:text-6xl lg:text-7xl">
                Vinos con historia,
                <br />
                <em className="font-medium text-accent">platitos para compartir.</em>
              </h1>
              <p className="mt-6 max-w-md text-lg text-muted-foreground">
                Una barra, una cava llena de etiquetas de pequeños productores y una cocina que
                acompaña cada copa. Vení a quedarte un rato.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <MessageCircle className="size-4" aria-hidden />
                  Reservar por WhatsApp
                </a>
                <a href="#carta" className="btn btn-ghost">
                  Ver la carta
                </a>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-border pt-6 text-sm">
                <div>
                  <dt className="eyebrow">Dónde</dt>
                  <dd className="mt-2 text-muted-foreground">{site.address}, Villa Ballester</dd>
                </div>
                <div>
                  <dt className="eyebrow">Cuándo</dt>
                  <dd className="mt-2 text-muted-foreground">
                    <a href="#visitanos" className="underline decoration-border underline-offset-4 hover:text-foreground">
                      Ver horarios
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md md:max-w-none">
              <img
                src={copas.url}
                alt="Copas de vino blanco, rosado y tinto sobre una mesa de madera con un plato para compartir"
                width={810}
                height={1080}
                fetchPriority="high"
                className="aspect-[3/4] w-full rounded-t-full border border-border object-cover shadow-[var(--shadow-elegant)]"
              />
              <div className="absolute -bottom-5 -left-3 flex size-24 items-center justify-center rounded-full border border-accent/60 bg-background text-accent sm:-left-6 sm:size-28">
                <Logo variant="symbol" className="h-14 w-auto sm:h-16" />
              </div>
            </div>
          </div>
        </section>

        {/* Carta */}
        <section id="carta" className="border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <div className="max-w-2xl">
              <p className="eyebrow">La carta</p>
              <h2 className="mt-4 text-4xl text-foreground sm:text-5xl">
                Para picar, para brindar, para volver.
              </h2>
              <p className="mt-4 text-muted-foreground">
                La carta cambia con la temporada y con lo que llega a la cava. Consultanos por la
                selección del día.
              </p>
            </div>
            <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
              <MenuList title="Platitos" items={platitos} />
              <MenuList title="Vinos por copa" items={vinos} />
            </div>
          </div>
        </section>

        {/* Galería */}
        <section aria-label="Platos de Mosto" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-16 sm:px-8 md:grid-cols-4 md:gap-4">
            {gallery.map((g, i) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                loading="lazy"
                width={480}
                height={640}
                className={`aspect-[3/4] w-full rounded-sm border border-border object-cover ${i % 2 === 1 ? "md:mt-10" : ""}`}
              />
            ))}
          </div>
        </section>

        {/* La casa */}
        <section id="casa" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <img
                src={platos.url}
                alt="Platos servidos sobre la mesa en Mosto"
                loading="lazy"
                width={1080}
                height={1080}
                className="col-span-2 aspect-[16/9] w-full rounded-sm border border-border object-cover"
              />
              <img
                src={cava.url}
                alt="Estantería de madera llena de botellas de vino en Mosto"
                loading="lazy"
                width={480}
                height={640}
                className="aspect-[3/4] w-full rounded-sm border border-border object-cover"
              />
              <img
                src={vidriera.url}
                alt="Botella de vino con moño sobre una tabla de madera en la vidriera del local"
                loading="lazy"
                width={486}
                height={640}
                className="aspect-[3/4] w-full rounded-sm border border-border object-cover"
              />
            </div>
            <div>
              <p className="eyebrow">La casa</p>
              <h2 className="mt-4 text-4xl text-foreground sm:text-5xl">
                Una cava para descubrir, botella a botella.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Elegimos vinos de bodegas chicas y proyectos de autor de todo el país. Podés
                tomarlos acá, por copa o por botella, o llevártelos a casa.
              </p>
              <p className="mt-4 text-muted-foreground">
                ¿Buscás un regalo? Armamos la botella lista para entregar y te ayudamos a elegir
                según a quién se la vas a dar.
              </p>
            </div>
          </div>
        </section>

        {/* Visitanos */}
        <section id="visitanos" className="border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
              <div>
                <p className="eyebrow">Visitanos</p>
                <h2 className="mt-4 text-4xl text-foreground sm:text-5xl">
                  Te guardamos una mesa.
                </h2>
                <p className="mt-5 max-w-md text-muted-foreground">
                  Escribinos por WhatsApp con el día, la hora y cuántos son. Te confirmamos al
                  toque.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary mt-8"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Reservar por WhatsApp
                </a>
              </div>
              <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
                <div className="bg-background p-7">
                  <MapPin className="size-5 text-accent" aria-hidden />
                  <h3 className="mt-4 text-2xl text-foreground">Dónde estamos</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{site.address}</p>
                  <p className="text-sm text-muted-foreground">{site.city}</p>
                </div>
                <div className="bg-background p-7">
                  <Clock className="size-5 text-accent" aria-hidden />
                  <h3 className="mt-4 text-2xl text-foreground">Horarios</h3>
                  <ul className="mt-2 text-sm text-muted-foreground">
                    {site.hours.map((h) => (
                      <li key={h.days} className="py-1">
                        <span className="block font-medium text-foreground">{h.days}</span>
                        <span className="block">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="text-foreground">
            <Logo variant="full" className="h-16 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              {site.tagline} en Villa Ballester.
            </p>
          </div>
          <div>
            <p className="eyebrow">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                {site.address}, {site.city}
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <MessageCircle className="size-4 text-accent" aria-hidden />
                  {site.whatsappLabel}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Instagram className="size-4 text-accent" aria-hidden />
                  {site.instagramLabel}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Horarios</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex gap-5 text-sm text-muted-foreground">
              <li><a href="#carta" className="hover:text-foreground">Carta</a></li>
              <li><a href="#casa" className="hover:text-foreground">La casa</a></li>
              <li><a href="#visitanos" className="hover:text-foreground">Visitanos</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Mosto · Beber con moderación. Prohibida su venta a menores de 18 años.
        </div>
      </footer>
    </div>
  );
}
