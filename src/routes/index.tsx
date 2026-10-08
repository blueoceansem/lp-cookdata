import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import {
  FileText,
  Banknote,
  Flame,
  Mic,
  Wallet,
  Camera,
  Sparkles,
  ClipboardList,
  ArrowRight,
  Check,
} from "lucide-react";

import logoAsset from "@/assets/cookdata-icon.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cookdata — Seu restaurante lucrando de verdade" },
      {
        name: "description",
        content:
          "O Cookdata transforma nota fiscal em DRE pronto, automaticamente. Pare de fechar o mês sem saber se ganhou ou perdeu.",
      },
      { property: "og:title", content: "Cookdata — Seu restaurante lucrando de verdade" },
      {
        property: "og:description",
        content:
          "Nota fiscal vira DRE pronto, sem planilha e sem contador. Fluxo de caixa em mapa de calor e lançamento por voz com IA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

/* ---------- Entrance reveal on scroll ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <img src={logoAsset.url} alt="Cookdata" className="h-9 w-9" />
      <span
        className={`text-xl font-bold tracking-tight ${dark ? "text-primary-foreground" : "text-ink"}`}
      >
        Cookdata
      </span>
    </div>
  );
}

function CTAButton({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <a
      href="https://cookdata.app/auth?mode=signup"
      className={`animate-cta group inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-[13px] font-semibold shadow-xl transition-transform hover:scale-105 sm:w-auto sm:gap-3 sm:px-8 sm:py-4 sm:text-base ${
        dark
          ? "bg-primary-foreground text-leaf-deep"
          : "bg-gradient-to-r from-leaf to-leaf-deep text-primary-foreground"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
    </a>
  );
}

function LandingPage() {
  return (
    <div className="overflow-x-clip bg-background text-foreground">
      <Header />
      <Hero />
      <Identification />
      <Agitation />
      <Solution />
      <HowItWorks />
      <NotAnotherSystem />
      <Differentiator />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ---------- Header ---------- */
function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
        <Logo />
        <a
          href="https://cookdata.app/auth?mode=signup"
          className="rounded-full bg-gradient-to-r from-leaf to-leaf-deep px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
        >
          Começar agora
        </a>
      </div>
    </header>
  );
}

/* ---------- 1. Hero ---------- */
function Hero() {
  return (
    <section className="relative flex min-h-screen items-center pt-24 pb-16">
      {/* organic blobs */}
      <div className="blob animate-drift -right-32 -top-24 h-[28rem] w-[28rem] opacity-60" />
      <div className="blob-soft animate-drift-slow -left-40 top-1/3 h-96 w-96" />
      <div className="blob-soft animate-drift right-1/4 bottom-0 h-64 w-64 opacity-70" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              DRE automático para restaurantes
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
              Seu restaurante trabalha todo dia.
              <br />
              <span className="text-gradient-leaf">Você não sabe se ganha ou perde.</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sem DRE, o resultado do mês é um chute.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10">
              <CTAButton>Quero saber se estou lucrando de verdade</CTAButton>
            </div>
          </Reveal>
        </div>

        {/* Hero visual: DRE card mock */}
        <Reveal delay={300} className="hidden lg:block">
          <div className="relative">
            <div className="blob-dark animate-drift-slow absolute -top-10 -right-10 h-40 w-40 opacity-80" />
            <div className="relative rounded-[2.5rem] border border-border bg-card p-8 shadow-2xl">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-muted-foreground">DRE · Outubro</p>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Atualizado agora
                </span>
              </div>
              <p className="mt-6 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Resultado líquido
              </p>
              <p className="mt-1 text-5xl font-extrabold text-gradient-leaf">R$ 18.420</p>
              <div className="mt-8 space-y-4">
                {[
                  { label: "Receita bruta", value: "R$ 96.300", w: "92%" },
                  { label: "Custos (CMV)", value: "R$ 34.100", w: "58%" },
                  { label: "Despesas fixas", value: "R$ 28.750", w: "46%" },
                  { label: "Impostos e taxas", value: "R$ 15.030", w: "30%" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{row.label}</span>
                      <span className="font-semibold text-ink">{row.value}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-leaf to-leaf-deep"
                        style={{ width: row.w }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 2. Identificação ---------- */
function Identification() {
  return (
    <section className="relative bg-cream py-28">
      <div className="blob-soft animate-drift -right-24 top-10 h-72 w-72" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <Reveal>
          <p className="text-2xl leading-relaxed font-medium text-ink sm:text-3xl">
            Você abre o restaurante cedo, fecha tarde, lida com fornecedor, com equipe, com
            cliente — e no fim do mês, se alguém te perguntar{" "}
            <span className="text-gradient-leaf font-bold">quanto sobrou de verdade</span>,
            você não sabe responder com certeza.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 text-lg text-muted-foreground">
            Não é falta de esforço. É que ninguém te deu uma forma simples de enxergar isso.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 3. Agitação ---------- */
function Agitation() {
  const pains = [
    "Você não sabe se o problema é vender pouco ou gastar mal",
    "Decisões de comprar, contratar ou investir são tomadas no achismo",
    "Um mês bom e um mês ruim parecem iguais, porque ninguém consegue comparar com número real",
    "O prejuízo, quando existe, só aparece quando já é tarde pra reagir",
  ];

  return (
    <section className="relative overflow-hidden bg-ink py-28 text-primary-foreground">
      <div className="blob-dark animate-drift -left-24 -top-24 h-80 w-80 opacity-50" />
      <div className="blob-dark animate-drift-slow -bottom-32 -right-20 h-96 w-96 opacity-40" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <h2 className="max-w-3xl text-3xl leading-tight font-extrabold sm:text-4xl">
            Isso não é um detalhe. É o motivo pelo qual restaurante fecha achando que{" "}
            <span className="text-leaf">"não estava dando"</span>.
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/70">
            Muitas vezes não é o negócio que não dá — é a falta de controle que mascara tudo:
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {pains.map((pain, i) => (
            <Reveal key={pain} delay={i * 120}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-colors hover:border-leaf/40">
                <span className="icon-chip mt-0.5 h-10 w-10 shrink-0">
                  <Flame className="h-5 w-5" />
                </span>
                <p className="leading-relaxed text-primary-foreground/90">{pain}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. A virada ---------- */
function Solution() {
  const features = [
    {
      icon: FileText,
      title: "DRE automático",
      desc: "Direto da nota fiscal, sem planilha, sem contador pra isso",
    },
    {
      icon: Banknote,
      title: "Valor líquido real",
      desc: 'Sem estimativa, sem "mais ou menos"',
    },
    {
      icon: Flame,
      title: "Fluxo de caixa em mapa de calor",
      desc: "Veja de cara quais dias pesam mais",
    },
    {
      icon: Mic,
      title: "Lançamento por voz com IA",
      desc: "Fale, o sistema lança e organiza sozinho",
    },
    {
      icon: Wallet,
      title: "Controle de pagamentos e boletos",
      desc: "Tudo num só lugar",
    },
  ];

  return (
    <section className="relative py-28">
      <div className="blob-soft animate-drift-slow -left-32 bottom-0 h-96 w-96" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl leading-tight font-extrabold text-ink sm:text-4xl">
            O Cookdata transforma <span className="text-gradient-leaf">nota fiscal em DRE pronto</span>, automaticamente. Você para de trabalhar no
            escuro.
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-4 text-center text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            O que ele faz, na prática
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="group h-full rounded-[2rem] border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl">
                <span className="icon-chip h-14 w-14">
                  <f.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}

          {/* Heatmap teaser card */}
          <Reveal delay={500}>
            <div className="h-full rounded-[2rem] bg-gradient-to-br from-leaf to-leaf-deep p-8 text-primary-foreground shadow-xl">
              <p className="text-sm font-semibold tracking-wide uppercase opacity-80">
                Mapa de calor · caixa
              </p>
              <div className="mt-5 grid grid-cols-7 gap-1.5">
                {Array.from({ length: 28 }).map((_, i) => {
                  const op = 0.25 + ((i * 37) % 70) / 100;
                  return (
                    <div
                      key={i}
                      className="heat-cell aspect-square rounded-md bg-primary-foreground"
                      style={
                        {
                          "--cell-opacity": op,
                          "--cell-delay": `${i * 140}ms`,
                          opacity: op,
                        } as CSSProperties
                      }
                    />
                  );
                })}
              </div>
              <p className="mt-5 text-sm opacity-90">
                Os dias que pesam mais, visíveis de cara.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Como funciona ---------- */
function HowItWorks() {
  const steps = [
    {
      icon: Camera,
      title: "Você lança",
      desc: "A nota, o pagamento ou o boleto — por foto ou por voz",
    },
    {
      icon: Sparkles,
      title: "O sistema organiza",
      desc: "Tudo automaticamente, sem você tocar em planilha",
    },
    {
      icon: ClipboardList,
      title: "Seu DRE fica pronto",
      desc: "Atualizado, sempre que você quiser ver",
    },
  ];

  return (
    <section className="relative bg-cream py-28">
      <div className="blob-soft animate-drift -right-28 top-16 h-80 w-80" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold text-ink sm:text-4xl">
            Simples de verdade: <span className="text-gradient-leaf">3 passos</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 150}>
              <div className="relative text-center">
                <div className="relative mx-auto w-fit">
                  <span className="icon-chip h-20 w-20">
                    <s.icon className="h-10 w-10" />
                  </span>
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p className="mt-14 text-center text-lg font-medium text-ink">
            Sem treinamento. Sem curva de aprendizado. Sem precisar contratar ninguém pra
            operar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 6. Não é mais um sistema ---------- */
function NotAnotherSystem() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-primary-foreground">
      <div className="blob-dark animate-drift -right-24 -top-24 h-80 w-80 opacity-50" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <Reveal>
          <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl">
            Não é <span className="text-leaf">"mais um sistema pra aprender"</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-8 text-xl leading-relaxed text-primary-foreground/85">
            Não troca seu sistema atual — só te mostra o que ele nunca mostrou.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="mt-6 leading-relaxed text-primary-foreground/60">
            Foi feito por quem também fechou caixa de restaurante sem saber se estava no
            lucro ou no prejuízo — e resolveu o problema pra si antes de oferecer pra você.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 7. Diferencial ---------- */
function Differentiator() {
  const traditional = [
    "Feito pra quem tem financeiro dedicado",
    "Complexo, cheio de campo que você nunca vai usar",
    "Curva de aprendizado longa",
  ];
  const cookdata = [
    "Pensado pra quem opera sozinho",
    "Sem tempo, sem equipe pra isso — tudo bem",
    "Lançamento por voz e foto, sem treinamento",
  ];

  return (
    <section className="relative py-28">
      <div className="blob-soft animate-drift-slow -left-24 top-20 h-72 w-72" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold text-ink sm:text-4xl">
            Diferente do que já existe <span className="text-gradient-leaf">no mercado</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal delay={100}>
            <div className="h-full rounded-[2rem] border border-border bg-muted/50 p-8">
              <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
                Sistemas tradicionais
              </p>
              <ul className="mt-6 space-y-4">
                {traditional.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-muted-foreground/40" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={250}>
            <div className="h-full rounded-[2rem] bg-gradient-to-br from-leaf to-leaf-deep p-8 text-primary-foreground shadow-xl">
              <p className="text-sm font-semibold tracking-widest uppercase opacity-80">
                Cookdata
              </p>
              <ul className="mt-6 space-y-4">
                {cookdata.map((t) => (
                  <li key={t} className="flex items-start gap-3 font-medium">
                    <Check className="mt-0.5 h-5 w-5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. FAQ ---------- */
function FAQ() {
  const items = [
    {
      q: "Preciso trocar o sistema que já uso?",
      a: "Não. O Cookdata entra em conjunto com o que você já opera — sem migração.",
    },
    {
      q: "Vou precisar de treinamento?",
      a: "Não. O lançamento por voz e por foto elimina a curva de aprendizado.",
    },
    {
      q: "Como sei que o número vai estar certo?",
      a: "O DRE é montado automaticamente a partir da própria nota fiscal e dos lançamentos — sem cálculo manual, sem margem pra erro de digitação.",
    },
  ];

  return (
    <section className="relative bg-cream py-28">
      <div className="blob-soft animate-drift -right-24 bottom-10 h-72 w-72" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold text-ink sm:text-4xl">
            Perguntas de quem está <span className="text-gradient-leaf">quase decidindo</span>
          </h2>
        </Reveal>
        <div className="mt-12 space-y-4">
          {items.map((item, i) => (
            <Reveal key={item.q} delay={i * 120}>
              <details className="group rounded-3xl border border-border bg-card p-6 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  "{item.q}"
                  <span className="icon-chip h-9 w-9 shrink-0 transition-transform group-open:rotate-45">
                    <ArrowRight className="h-4 w-4 -rotate-45" />
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. CTA final ---------- */
function FinalCTA() {
  return (
    <section id="comecar" className="relative overflow-hidden bg-ink py-32 text-primary-foreground">
      <div className="blob-dark animate-drift -left-28 -top-28 h-96 w-96 opacity-60" />
      <div className="blob-dark animate-drift-slow -bottom-36 -right-28 h-[26rem] w-[26rem] opacity-50" />
      <div className="blob animate-drift left-1/3 bottom-0 h-48 w-48 opacity-30" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <Reveal>
          <img src={logoAsset.url} alt="" className="mx-auto h-16 w-16" />
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-8 text-3xl leading-tight font-extrabold sm:text-5xl">
            Pare de fechar o mês sem saber se <span className="text-leaf">ganhou ou perdeu</span>.
          </h2>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-12">
            <CTAButton dark>Quero ver meu DRE pronto em segundos</CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-ink py-10 text-primary-foreground/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 sm:flex-row">
        <Logo dark />
        <p className="text-sm">© {new Date().getFullYear()} Cookdata. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
