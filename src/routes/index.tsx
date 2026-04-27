import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties, MouseEvent } from "react";

import logoImage from "../assets/club-castelar-logo.png";
import heroImage from "../assets/club-pool-main.png";
import poolKidsImage from "../assets/club-natacion-ninos.png";
import gymPoolImage from "../assets/club-gimnasio-pileta.png";
import frontImage from "../assets/club-frente.png";
import poolWideImage from "../assets/club-pileta-wide.png";
import poolLaneImage from "../assets/club-pileta-lane.png";
import gymImage from "../assets/club-gimnasio.png";
import roomImage from "../assets/club-salon.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Club Castelar | Gimnasio, Natación y Comunidad" },
      {
        name: "description",
        content:
          "Sumate a Club Castelar: gimnasio, natación, Danibox, kick boxing y actividades familiares en Av. Estanislao Zeballos 2650.",
      },
      { property: "og:title", content: "Club Castelar | Entrená en comunidad" },
      {
        property: "og:description",
        content:
          "Un club familiar, inclusivo y energético en Castelar con gimnasio, piscina renovada, boxeo y actividades para todas las edades.",
      },
      { property: "og:image", content: heroImage },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: Index,
});

const phone = "+54 11 4483-0667";
const whatsappHref =
  "https://wa.me/541144830667?text=Hola%20Club%20Castelar%2C%20quiero%20consultar%20por%20actividades%20e%20inscripci%C3%B3n.";
const callHref = "tel:+541144830667";

const benefits = [
  ["Familia", "Un espacio donde chicos, adultos y abuelos se sienten parte desde el primer día."],
  ["Variedad", "Gimnasio, piscina, boxeo, kick boxing, fútbol y propuestas recreativas en un solo lugar."],
  ["Profes", "Equipos cercanos que acompañan, corrigen y motivan sin perder la calidez."],
  ["Instalaciones", "Ambientes amplios, piscina renovada y zonas pensadas para entrenar cómodo."],
  ["Accesible", "Planes pensados para que entrenar y pertenecer sea posible para más familias."],
  ["Inclusivo", "Un club abierto, respetuoso y LGBTQ+ friendly para moverte con libertad."],
];

const activities = [
  {
    name: "Gimnasio",
    tag: "Fuerza y bienestar",
    copy: "Entrená a tu ritmo con un ambiente cercano, equipos completos y acompañamiento real.",
    image: gymImage,
  },
  {
    name: "Natación",
    tag: "La favorita de las familias",
    copy: "Piscina renovada, aprendizaje seguro y clases que ayudan a los chicos a ganar confianza.",
    image: poolKidsImage,
  },
  {
    name: "Danibox",
    tag: "Actividad estrella",
    copy: "Boxeo recreativo con energía, técnica y comunidad: venís por la clase, te quedás por el grupo.",
    featured: true,
    image: roomImage,
  },
  {
    name: "Kick boxing",
    tag: "Dojo Ares",
    copy: "Disciplina, potencia y concentración en clases dinámicas para superarte cada semana.",
    image: gymPoolImage,
  },
  {
    name: "Fútbol y colonia",
    tag: "Movimiento y amigos",
    copy: "Actividades recreativas para jugar, compartir y crear recuerdos dentro del club.",
    image: poolWideImage,
  },
];

const facilities = [
  { name: "Gimnasio equipado", image: gymImage },
  { name: "Piscina renovada", image: poolLaneImage },
  { name: "Clases grupales", image: roomImage },
  { name: "Frente del club", image: frontImage },
];

const reviews = [
  "Es gratificante tener a nuestros hijos en este club. Se sienten cuidados, acompañados y felices.",
  "Danibox es la joya del club: energía, profes excelentes y un grupo que te hace volver.",
  "Excelente para chicos y familia. Ambiente cálido, buenos espacios y mucha comunidad.",
  "La pileta renovada y los profes hacen la diferencia. Mi hijo espera la clase toda la semana.",
];

const schedule = [
  ["Gimnasio", "Lunes a viernes", "Amplia franja horaria"],
  ["Gimnasio", "Sábados", "Turnos de mañana y tarde"],
  ["Administración", "Lunes a viernes", "Atención para consultas e inscripción"],
  ["Actividades", "Según disciplina", "Consultá cupos y grupos disponibles"],
];

function Index() {
  const handlePointer = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <main className="min-h-screen bg-background text-foreground" onMouseMove={handlePointer}>
      <FloatingWhatsApp />
      <Hero />
      <section id="actividades" className="light-field px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Todo lo que necesitás para moverte"
            title="Un club completo, pensado para entrenar y compartir"
            copy="No venís solo a hacer una actividad: venís a encontrar tu lugar, tu grupo y una rutina que se sostiene porque se disfruta."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([title, copy], index) => (
              <article
                key={title}
                className="magnetic-lift rounded-2xl border bg-card p-6 shadow-card reveal-up"
                style={{ animationDelay: `${index * 70}ms` } as CSSProperties}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <span className="text-xl font-black">{title.slice(0, 1)}</span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight text-card-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Activities />
      <Experience />
      <Reviews />
      <Facilities />
      <Schedule />
      <FinalCta />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden bg-primary text-hero-foreground">
      <img
        src={heroImage}
        alt="Familias y profesores entrenando juntos en Club Castelar"
        width={1600}
        height={960}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-hero)]" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3 font-black tracking-tight">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-card/95 p-1.5 shadow-action transition-transform group-hover:rotate-3">
            <img src={logoImage} alt="Logo Club Castelar" width={44} height={44} className="h-full w-full object-contain" />
          </span>
          <span className="text-lg">Club Castelar</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
          <a className="transition-opacity hover:opacity-80" href="#actividades">Actividades</a>
          <a className="transition-opacity hover:opacity-80" href="#resenas">Reseñas</a>
          <a className="transition-opacity hover:opacity-80" href="#horarios">Horarios</a>
        </div>
        <a
          href={whatsappHref}
          className="rounded-full bg-warm px-5 py-3 text-sm font-extrabold text-warm-foreground shadow-action transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-ring"
        >
          WhatsApp
        </a>
      </nav>
      <div id="inicio" className="mx-auto grid min-h-[calc(92vh-86px)] max-w-7xl items-center px-5 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-4xl reveal-up">
          <p className="mb-5 inline-flex rounded-full border border-hero-foreground/25 bg-primary/35 px-4 py-2 text-sm font-bold backdrop-blur">
            +1200 reseñas · 4.3 ⭐ · Av. Estanislao Zeballos 2650
          </p>
          <h1 className="max-w-4xl text-balance text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Tu lugar para entrenar, crecer y disfrutar en comunidad
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-hero-foreground/90 sm:text-xl">
            Gimnasio, natación, boxeo y actividades para todas las edades en un club familiar, inclusivo y lleno de energía en Castelar.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              className="inline-flex items-center justify-center rounded-full bg-warm px-7 py-4 text-base font-black text-warm-foreground shadow-action transition-transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ring"
            >
              Escribinos por WhatsApp
            </a>
            <a
              href="#actividades"
              className="inline-flex items-center justify-center rounded-full border border-hero-foreground/35 bg-primary/20 px-7 py-4 text-base font-black text-hero-foreground backdrop-blur transition-transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ring"
            >
              Ver actividades
            </a>
          </div>
        </div>
        <div className="mt-12 grid gap-3 justify-self-end sm:grid-cols-3 lg:mt-0 lg:max-w-lg">
          {["Natación para chicos", "Danibox comunidad", "Gimnasio familiar"].map((item, index) => (
            <div
              key={item}
              className="rounded-2xl border border-hero-foreground/20 bg-hero-foreground/10 p-4 text-sm font-bold backdrop-blur reveal-up"
              style={{ animationDelay: `${220 + index * 90}ms` } as CSSProperties}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center reveal-up">
      <p className="text-sm font-black uppercase tracking-[0.18em] text-warm">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-4xl font-black tracking-tight text-foreground sm:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-muted-foreground">{copy}</p>
    </div>
  );
}

function Activities() {
  return (
    <section className="bg-background px-5 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Actividades destacadas"
          title="Elegí cómo querés empezar"
          copy="Cada propuesta tiene su propia energía, pero todas comparten algo: profes cercanos, grupos reales y ganas de verte progresar."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          {activities.map((activity, index) => (
            <article
              key={activity.name}
              className={`magnetic-lift overflow-hidden rounded-2xl border bg-card shadow-card reveal-up ${activity.featured ? "lg:col-span-2" : ""}`}
              style={{ animationDelay: `${index * 80}ms` } as CSSProperties}
            >
              <div className="h-48 overflow-hidden bg-secondary">
                <img
                  src={activity.image}
                  alt={`Actividad ${activity.name} en Club Castelar`}
                  width={900}
                  height={620}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-500 hover:scale-105 ${index % 2 ? "object-right" : "object-left"}`}
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-warm">{activity.tag}</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-card-foreground">{activity.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{activity.copy}</p>
                <a
                  href={whatsappHref}
                  className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-black text-primary-foreground transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-ring"
                >
                  Consultar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="bg-primary px-5 py-16 text-primary-foreground sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="reveal-up">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-energy">La experiencia Club Castelar</p>
          <h2 className="mt-4 text-balance text-4xl font-black tracking-tight sm:text-5xl">
            Acá entrenar se siente distinto porque nadie es un número
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-8 text-primary-foreground/86 reveal-up reveal-delay-1">
          <p>
            Hay chicos que aprendieron a nadar y hoy entran a la pileta con una sonrisa enorme. Hay familias que se cruzan en el club, se saludan por el nombre y terminan compartiendo rutinas, mates, partidos y logros.
          </p>
          <p>
            Club Castelar mezcla la energía de un gimnasio moderno con eso que no se compra: pertenencia. Venís a moverte, sí. Pero también venís a sentirte cómodo, acompañado y parte de una comunidad que te impulsa.
          </p>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="resenas" className="bg-soft px-5 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Confianza que se nota"
          title="Más de 1200 reseñas y una comunidad que recomienda"
          copy="La mejor carta de presentación del club son las historias de quienes entrenan, traen a sus hijos y vuelven cada semana."
        />
        <div className="no-scrollbar mt-10 flex snap-x gap-5 overflow-x-auto pb-4">
          {reviews.map((review, index) => (
            <article
              key={review}
              className="min-w-[82%] snap-center rounded-2xl border bg-card p-7 shadow-card sm:min-w-[45%] lg:min-w-[30%] reveal-up"
              style={{ animationDelay: `${index * 90}ms` } as CSSProperties}
            >
              <div className="text-xl text-warm">★★★★★</div>
              <p className="mt-5 text-lg font-bold leading-8 text-card-foreground">“{review}”</p>
              <p className="mt-5 text-sm font-black text-muted-foreground">Comunidad Club Castelar</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section className="bg-background px-5 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Instalaciones"
          title="Espacios para entrenar, aprender y encontrarte"
          copy="Ambientes funcionales, luminosos y preparados para que cada actividad tenga su lugar."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {facilities.map((item, index) => (
            <figure key={item.name} className="group relative min-h-72 overflow-hidden rounded-2xl shadow-card reveal-up" style={{ animationDelay: `${index * 80}ms` } as CSSProperties}>
              <img
                src={item.image}
                alt={`${item.name} de Club Castelar`}
                width={900}
                height={620}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-primary/80 p-5 text-lg font-black text-primary-foreground backdrop-blur">
                {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section id="horarios" className="bg-soft px-5 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Horarios"
          title="Horarios flexibles para adaptarse a tu rutina"
          copy="Consultá cupos por actividad y encontrá el momento que mejor encaje con tu semana."
        />
        <div className="mt-10 overflow-hidden rounded-2xl border bg-card shadow-card reveal-up">
          {schedule.map(([area, days, hours], index) => (
            <div key={`${area}-${index}`} className="grid gap-2 border-b p-5 last:border-b-0 sm:grid-cols-3 sm:items-center">
              <strong className="text-lg text-card-foreground">{area}</strong>
              <span className="font-semibold text-muted-foreground">{days}</span>
              <span className="font-bold text-primary">{hours}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-primary px-5 py-16 text-primary-foreground sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center reveal-up">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-energy">Tu próxima rutina empieza acá</p>
        <h2 className="mt-4 text-balance text-5xl font-black tracking-tight sm:text-6xl">Sumate hoy al Club Castelar</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/86">
          Escribinos, contanos qué actividad te interesa y te ayudamos a encontrar el mejor plan para vos o tu familia.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappHref} className="rounded-full bg-warm px-8 py-4 font-black text-warm-foreground shadow-action transition-transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ring">
            Quiero inscribirme
          </a>
          <a href={callHref} className="rounded-full border border-primary-foreground/30 px-8 py-4 font-black text-primary-foreground transition-transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-ring">
            Llamar al club
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-foreground">Club Castelar</h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            Av. Estanislao Zeballos 2650, Castelar, Buenos Aires. Gimnasio familiar, piscina, boxeo y actividades para todas las edades.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappHref} className="rounded-full bg-primary px-5 py-3 text-sm font-black text-primary-foreground focus:outline-none focus:ring-4 focus:ring-ring">WhatsApp</a>
            <a href={callHref} className="rounded-full bg-secondary px-5 py-3 text-sm font-black text-secondary-foreground focus:outline-none focus:ring-4 focus:ring-ring">{phone}</a>
            <a href="https://www.facebook.com/search/top?q=club%20castelar" className="rounded-full bg-secondary px-5 py-3 text-sm font-black text-secondary-foreground focus:outline-none focus:ring-4 focus:ring-ring">Facebook</a>
          </div>
        </div>
        <iframe
          title="Mapa de Club Castelar en Av. Estanislao Zeballos 2650"
          src="https://www.google.com/maps?q=Av.%20Estanislao%20Zeballos%202650%2C%20Castelar%2C%20Buenos%20Aires%2C%20Argentina&output=embed"
          className="h-80 w-full rounded-2xl border shadow-card"
          loading="lazy"
        />
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref}
      aria-label="Escribir por WhatsApp a Club Castelar"
      className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-warm text-2xl font-black text-warm-foreground shadow-float transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-ring"
    >
      ☎
    </a>
  );
}
