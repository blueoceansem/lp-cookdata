import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import logoAsset from "@/assets/cookdata-icon.png.asset.json";

const SIGNUP_URL = "https://cookdata.app/auth?mode=signup";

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

/* ---------- Inline icons (same strokes as the reference design) ---------- */
function ArrowIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ReceiptIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </svg>
  );
}

function MicIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className={className}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0014 0M12 18v3" />
    </svg>
  );
}

function SunIcon({ className = "h-[34px] w-[34px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function ChartIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M4 19V11M10 19V5M16 19v-6M22 19H2" />
    </svg>
  );
}

function CardIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h4" />
    </svg>
  );
}

function GridIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function BillIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
      <path d="M9 7h6M9 11h6M9 15h4" />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#5F7767" strokeWidth="2.4" className={`h-[22px] w-[22px] ${className}`}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1F6E3C" strokeWidth="2.6" className={`h-[22px] w-[22px] ${className}`}>
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

/* ---------- Shared bits ---------- */
function Logo({ className = "text-[22px]" }: { className?: string }) {
  return (
    <a href="#" className={`flex items-center gap-2.5 font-bold no-underline ${className}`}>
      <img src={logoAsset.url} alt="" width={30} height={30} className="h-[30px] w-[30px]" />
      Cookdata
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${
        light ? "text-[#8FDB72]" : "text-leaf"
      }`}
    >
      <span className="h-0.5 w-[22px] bg-current" />
      {children}
    </span>
  );
}

function CTAButton({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={SIGNUP_URL}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-[13px] font-semibold text-white no-underline transition duration-200 hover:-translate-y-0.5 hover:brightness-108 sm:w-auto sm:gap-2.5 sm:px-[28px] sm:py-[18px] sm:text-[16px] ${
        dark ? "bg-dark hover:bg-black" : "bg-[image:var(--grad)] shadow-[0_8px_24px_-8px_rgba(60,150,50,0.55)]"
      }`}
    >
      {children}
      <ArrowIcon />
    </a>
  );
}

function LandingPage() {
  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <Nav />
      <Hero />
      <Story />
      <Problem />
      <Features />
      <Steps />
      <Why />
      <FAQ />
      <Final />
      <Footer />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1160px] items-center justify-between px-4 sm:px-6">
        <Logo />
        <a
          href={SIGNUP_URL}
          className="inline-flex items-center rounded-full bg-[image:var(--grad)] px-4 py-2.5 text-sm font-semibold text-white no-underline transition duration-200 hover:-translate-y-0.5 hover:brightness-108 sm:px-5 sm:text-[15px]"
        >
          Começar agora
        </a>
      </div>
    </nav>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <header className="relative overflow-hidden pt-11 pb-20 sm:pt-[84px] sm:pb-[104px]">
      <div className="blob -top-[140px] -right-[160px] -z-10 h-[520px] w-[520px]" />
      <div className="blob blob-b2 -bottom-[120px] -left-[200px] -z-10 h-[380px] w-[380px]" />

      <div className="mx-auto grid max-w-[1160px] items-center gap-[70px] px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <Reveal>
            <Eyebrow>DRE automático para restaurantes</Eyebrow>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-4 mb-[22px] text-[clamp(30px,3.7vw,56px)] leading-[1.16] font-bold tracking-[-0.022em]">
              <span className="mx-auto block max-w-[20ch] text-balance lg:mx-0">
                Seu restaurante trabalha todo dia.
              </span>
              <span className="text-gradient-leaf mx-auto mt-1 block max-w-[20ch] text-balance lg:mx-0">
                Você não sabe se ganha ou perde.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mb-[30px] max-w-[38ch] text-[16px] leading-[1.55] text-ink2 lg:mx-0 lg:text-[19px]">
              Sem DRE, o resultado do mês é um chute.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <CTAButton>Quero saber se estou lucrando de verdade</CTAButton>
          </Reveal>
        </div>

        {/* DRE card */}
        <Reveal delay={300} className="lg:pt-7">
          <div className="relative">
            <div className="relative rounded-3xl bg-card p-[26px] shadow-[0_30px_60px_-30px_rgba(15,30,21,0.35),0_0_0_1px_var(--line)]">
              <div className="mb-[18px] flex items-center justify-between text-[13px] text-ink2">
                <b className="text-base font-semibold text-ink">DRE</b>
                <span className="rounded-full bg-herb-l px-2.5 py-[5px] text-xs font-semibold text-herb">
                  ● ao vivo
                </span>
              </div>
              {[
                { label: "Receita bruta", value: "R$ 84.320", neg: false },
                { label: "Taxas maquininha", value: "− R$ 2.108", neg: true },
                { label: "Insumos (CMV)", value: "− R$ 29.512", neg: true },
                { label: "Folha + fixos", value: "− R$ 38.940", neg: true },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between border-b border-dashed border-line py-[11px] text-[15px]"
                >
                  <span>{row.label}</span>
                  <span
                    className={`font-medium tabular-nums ${row.neg ? "text-[#B4473A]" : ""}`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span>Resultado</span>
                <span className="tabular-nums text-herb">R$ 13.760</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-[9px] bg-bg2">
                <i className="bar-grow block h-full w-0 rounded-[9px] bg-herb" />
              </div>
            </div>

            {/* floating: NF-e → DRE */}
            <div className="absolute -top-[26px] right-2 flex items-center gap-3 rounded-2xl bg-[image:var(--grad)] px-4 py-3.5 text-[13px] text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] sm:-right-5">
              <ReceiptIcon />
              NF-e → DRE
            </div>

            {/* floating: voice wave */}
            <div className="absolute -bottom-[72px] left-2 flex items-center gap-3 rounded-2xl bg-dark px-4 py-3.5 text-cream shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] sm:-bottom-[30px] sm:-left-[34px]">
              <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-leaf">
                <MicIcon className="h-4 w-4 text-white" />
              </span>
              <span className="flex h-5 items-center gap-[3px]">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <i
                    key={i}
                    className="wave-bar"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </header>
  );
}

/* ---------- Story (dark) ---------- */
function Story() {
  return (
    <section className="bg-dark py-[76px] text-cream sm:py-[110px]">
      <Reveal className="mx-auto max-w-[820px] px-4 text-center sm:px-6">
        <p className="text-[clamp(26px,3.2vw,38px)] leading-[1.3] font-medium tracking-[-0.01em]">
          Você abre o restaurante cedo, fecha tarde, lida com fornecedor, com equipe, com
          cliente — e no fim do mês, se alguém te perguntar quanto sobrou de verdade,{" "}
          <span className="text-[#8FDB72]">você não sabe responder com certeza.</span>
        </p>
        <p className="mt-7 border-t-[3px] border-leaf pt-5 text-xl text-[#B5C6BA] sm:border-t-0 sm:border-l-[3px] sm:pt-0 sm:pl-5 sm:text-left">
          Não é falta de esforço. É que ninguém te deu uma forma simples de enxergar isso.
        </p>
      </Reveal>
    </section>
  );
}

/* ---------- Problem + bridge ---------- */
function Problem() {
  const pains = [
    "Você não sabe se o problema é vender pouco ou gastar mal",
    "Decisões de comprar, contratar ou investir são tomadas no achismo",
    "Um mês bom e um mês ruim parecem iguais, porque ninguém consegue comparar com número real",
    "O prejuízo, quando existe, só aparece quando já é tarde pra reagir",
  ];

  return (
    <section className="py-[76px] sm:py-[110px]">
      <div className="mx-auto grid max-w-[1160px] items-center gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="text-center lg:text-left">
          <Eyebrow>O problema</Eyebrow>
          <h2 className="mt-[18px] mb-5 text-[clamp(30px,3.6vw,46px)] leading-[1.12] font-bold tracking-[-0.025em]">
            Isso não é um detalhe. É o motivo pelo qual restaurante fecha achando que
            "não estava dando".
          </h2>
          <p className="text-lg text-ink2">
            Muitas vezes não é o negócio que não dá — é a falta de controle que mascara tudo:
          </p>
        </Reveal>
        <div className="grid gap-3.5">
          {pains.map((pain, i) => (
            <Reveal key={pain} delay={i * 100}>
              <div className="flex items-start gap-[18px] rounded-[18px] border border-line bg-card px-6 py-[22px] text-[17px] font-medium transition duration-250 hover:translate-x-1 hover:border-leaf">
                <b className="grid h-9 w-9 min-w-9 place-items-center rounded-[10px] bg-herb-l text-sm font-semibold text-leaf">
                  {String(i + 1).padStart(2, "0")}
                </b>
                {pain}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1160px] px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-8 rounded-[28px] bg-[image:var(--grad-box)] p-8 text-center text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:text-left">
            <p className="max-w-[720px] text-[clamp(22px,2.6vw,32px)] leading-[1.25] font-semibold">
              O Cookdata transforma nota fiscal em DRE pronto, automaticamente. Você para de
              trabalhar no escuro.
            </p>
            <div className="grid h-[72px] w-[72px] flex-none place-items-center rounded-[20px] bg-white/14">
              <SunIcon />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Features (bento + heatmap) ---------- */
const HEAT_PALETTE = ["#1E3326", "#24502F", "#2F7A3C", "#4FA83C", "#8FDB72"];
const HEAT_W = [1, 1, 2, 2, 3, 4, 3];
// Deterministic 5-week x 7-day heatmap (same feel as the reference's random grid)
const HEAT_CELLS = Array.from({ length: 35 }, (_, i) => {
  const d = i % 7;
  const jitter = ((i * 7 + 3) % 5) - 2; // -2..2 deterministic pseudo-random
  return Math.max(0, Math.min(4, HEAT_W[d]! + (jitter > 0 ? 1 : jitter < -1 ? -1 : 0)));
});

function Features() {
  const heatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heatRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("heat-on");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const features = [
    {
      icon: ChartIcon,
      title: "DRE automático",
      desc: "Direto da nota fiscal, sem planilha, sem contador pra isso",
      wide: true,
    },
    {
      icon: CardIcon,
      title: "Valor líquido real",
      desc: 'Sem estimativa, sem "mais ou menos"',
      wide: true,
    },
    {
      icon: GridIcon,
      title: "Fluxo de caixa em mapa de calor",
      desc: "Veja de cara quais dias pesam mais",
      wide: false,
    },
    {
      icon: MicIcon,
      title: "Lançamento por voz com IA",
      desc: "Fale, o sistema lança e organiza sozinho",
      wide: false,
    },
    {
      icon: BillIcon,
      title: "Controle de pagamentos e boletos",
      desc: "Tudo num só lugar",
      wide: false,
    },
  ];

  return (
    <section className="bg-bg2 py-[76px] sm:py-[110px]">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <Reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <Eyebrow>O que ele faz, na prática</Eyebrow>
        </Reveal>

        <div className="grid gap-[18px] lg:grid-cols-6">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 80}
              className={f.wide ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <div className="flex h-full flex-col items-center gap-2.5 rounded-[22px] border border-line bg-card p-[30px] text-center lg:items-start lg:text-left">
                <div className="mb-2 grid h-[46px] w-[46px] place-items-center rounded-[14px] bg-herb-l text-leaf">
                  <f.icon />
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.025em]">{f.title}</h3>
                <p className="text-ink2">{f.desc}</p>
              </div>
            </Reveal>
          ))}

          {/* Heatmap */}
          <Reveal delay={200} className="lg:col-span-6">
            <div
              ref={heatRef}
              className="grid items-center gap-10 rounded-[26px] bg-dark p-7 text-center text-cream sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:text-left"
            >
              <div>
                <Eyebrow light>Mapa de calor · Caixa</Eyebrow>
                <h3 className="mt-3.5 text-[clamp(28px,3vw,40px)] leading-[1.12] font-bold tracking-[-0.025em]">
                  Os dias que pesam mais, visíveis de cara.
                </h3>
              </div>
              <div className="grid grid-cols-7 gap-[7px]" aria-hidden="true">
                {HEAT_CELLS.map((v, i) => (
                  <i
                    key={i}
                    className="heat-cell"
                    style={
                      {
                        background: HEAT_PALETTE[v],
                        "--cell-delay": `${i * 25}ms`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Steps ---------- */
function Steps() {
  const steps = [
    {
      title: "Você lança",
      desc: "A nota, o pagamento ou o boleto — por foto ou por voz",
    },
    {
      title: "O sistema organiza",
      desc: "Tudo automaticamente, sem você tocar em planilha",
    },
    {
      title: "Seu DRE fica pronto",
      desc: "Atualizado, sempre que você quiser ver",
    },
  ];

  return (
    <section className="py-[76px] sm:py-[110px]">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <Reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <h2 className="text-[clamp(30px,3.6vw,46px)] leading-[1.12] font-bold tracking-[-0.025em]">
            Simples de verdade: 3 passos
          </h2>
        </Reveal>

        <div className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="absolute top-[34px] right-[12%] left-[12%] hidden border-t-2 border-dashed border-line md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 150}>
              <div className="relative px-2.5 text-center">
                <div
                  className={`mx-auto mb-[22px] grid h-[68px] w-[68px] place-items-center rounded-full text-[26px] font-bold ${
                    i === steps.length - 1
                      ? "bg-[image:var(--grad)] text-white"
                      : "border-2 border-leaf bg-card text-leaf"
                  }`}
                >
                  {i + 1}
                </div>
                <h3 className="mb-2 text-2xl font-bold tracking-[-0.025em]">{s.title}</h3>
                <p className="text-ink2">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p className="mx-auto mt-14 max-w-[760px] rounded-[20px] bg-herb-l px-7 py-[22px] text-center text-xl leading-[1.4] font-medium text-herb sm:rounded-full">
            Sem treinamento. Sem curva de aprendizado. Sem precisar contratar ninguém pra
            operar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Why (dark) + comparison ---------- */
function Why() {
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
    <section className="bg-dark py-[76px] text-cream sm:py-[110px]">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-[760px] text-center">
          <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.12] font-bold tracking-[-0.025em]">
            Não é "mais um sistema pra aprender"
          </h2>
          <p className="mt-[18px] text-xl text-[#B5C6BA]">
            Não troca seu sistema atual — só te mostra o que ele nunca mostrou.
          </p>
        </Reveal>

        <Reveal>
          <blockquote className="relative mx-auto mb-24 max-w-[860px] rounded-3xl border border-[#8FDB72]/22 bg-white/4 px-[22px] pt-11 pb-7 text-center text-[clamp(19px,2vw,23px)] leading-[1.55] font-medium sm:px-11 sm:pt-12 sm:pb-10">
            <span className="absolute -top-7 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-[image:var(--grad)] text-[44px] leading-[78px] font-bold text-white">
              “
            </span>
            Foi feito por quem também fechou caixa de restaurante sem saber se estava no
            lucro ou no prejuízo — e resolveu o problema pra si antes de oferecer pra você.
          </blockquote>
        </Reveal>

        <Reveal>
          <h3 className="mb-8 text-center text-[clamp(26px,3vw,36px)] leading-[1.12] font-bold tracking-[-0.025em]">
            Diferente do que já existe no mercado
          </h3>
        </Reveal>

        <div className="mx-auto grid max-w-[980px] gap-5 md:grid-cols-2">
          <Reveal delay={100}>
            <div className="h-full rounded-3xl bg-[#172A1E] p-[34px] text-[#8FA396]">
              <h4 className="mb-[22px] text-center text-xs font-bold tracking-[0.14em] md:text-left">
                SISTEMAS TRADICIONAIS
              </h4>
              <ul className="grid gap-4">
                {traditional.map((item) => (
                  <li key={item} className="flex gap-3 text-[17px]">
                    <XIcon className="mt-0.5 flex-none" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="h-full rounded-3xl bg-cream p-[34px] text-ink shadow-[0_0_0_3px_var(--leaf)]">
              <h4 className="mb-[22px] text-center text-xs font-bold tracking-[0.14em] text-leaf md:text-left">
                COOKDATA
              </h4>
              <ul className="grid gap-4">
                {cookdata.map((item) => (
                  <li key={item} className="flex gap-3 text-[17px]">
                    <CheckIcon className="mt-0.5 flex-none" />
                    {item}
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

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    {
      q: '"Preciso trocar o sistema que já uso?"',
      a: "Não. O Cookdata entra em conjunto com o que você já opera — sem migração.",
    },
    {
      q: '"Vou precisar de treinamento?"',
      a: "Não. O lançamento por voz e por foto elimina a curva de aprendizado.",
    },
    {
      q: '"Como sei que o número vai estar certo?"',
      a: "O DRE é montado automaticamente a partir da própria nota fiscal e dos lançamentos — sem cálculo manual, sem margem pra erro de digitação.",
    },
  ];

  return (
    <section className="py-[76px] sm:py-[110px]">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <Reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <h2 className="text-[clamp(30px,3.6vw,46px)] leading-[1.12] font-bold tracking-[-0.025em]">
            Perguntas de quem está quase decidindo
          </h2>
        </Reveal>
        {items.map((item, i) => (
          <Reveal key={item.q} delay={i * 80}>
            <details
              className="group mb-3.5 overflow-hidden rounded-[18px] border border-line bg-card"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-6 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="text-[28px] font-normal text-leaf transition duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-7 pb-6 text-ink2">{item.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function Final() {
  return (
    <section className="pb-[110px]">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[image:var(--grad-box)] px-[22px] py-14 text-center text-white sm:px-10 sm:py-20">
            <span className="absolute -top-[160px] -left-[140px] h-[420px] w-[420px] rounded-full border-2 border-white/18" />
            <span className="absolute -right-[90px] -bottom-[130px] h-[300px] w-[300px] rounded-full border-2 border-white/18" />
            <h2 className="relative mx-auto mb-[34px] max-w-[820px] text-[clamp(32px,4.4vw,58px)] leading-[1.12] font-bold tracking-[-0.025em]">
              Pare de fechar o mês sem saber se ganhou ou perdeu.
            </h2>
            <div className="relative">
              <CTAButton dark>Quero ver meu DRE pronto em segundos</CTAButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-ink2">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <Logo className="text-lg" />
        <span>© 2026 Cookdata. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
