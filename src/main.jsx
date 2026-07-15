import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ClipboardCheck, Gauge, History, Mail } from "lucide-react";
import "./styles.css";

const copy = {
  en: {
    langName: "English",
    title: "Armadillo | Operational Risk Visibility",
    description:
      "Armadillo helps small teams turn everyday operational problems into structured data, starting with supplier and delivery risk.",
    badge: "COMING SOON",
    headline: "Make your operational risks visible.",
    supporting:
      "Armadillo helps small teams turn everyday operational problems into structured data, identify recurring patterns, and understand where future disruptions are most likely to come from.",
    useCase:
      "Starting with supplier and delivery risk: record what actually arrived, track the issues unique to your business, and build a reliable history of every supplier relationship.",
    cta: "Get early access",
    ctaLine: "Business is risky. Running it blindly is optional.",
    subject: "Armadillo early access",
    footer: "© 2026 Armadillo",
    footerTagline: "A protective layer for your operations.",
    featuresLabel: "Armadillo features",
    illustrationTitle: "Structured armadillo shell risk visibility visual",
    illustrationDesc:
      "A restrained shell-inspired armadillo profile made from structured segments, with subtle data and risk markers.",
    features: [
      {
        icon: ClipboardCheck,
        title: "Capture what actually happened",
        body: "Record deliveries, delays, shortages, defects, photos, notes, and custom checks directly from a phone.",
      },
      {
        icon: Gauge,
        title: "Define risk your way",
        body: "Track the issues that matter to your business—from damaged packaging and wrong specifications to missing certificates, incorrect colors, or temperature at receipt.",
      },
      {
        icon: History,
        title: "Turn history into decisions",
        body: "See which suppliers, products, and operating conditions repeatedly create delays, losses, rework, and hidden costs.",
      },
    ],
  },
  uk: {
    langName: "Українська",
    title: "Armadillo | Видимість операційних ризиків",
    description:
      "Armadillo допомагає невеликим командам перетворювати щоденні операційні проблеми на структуровані дані, починаючи з ризиків постачання.",
    badge: "СКОРО",
    headline: "Зробіть операційні ризики видимими.",
    supporting:
      "Armadillo допомагає невеликим командам перетворювати щоденні операційні проблеми на структуровані дані, знаходити повторювані закономірності та розуміти, звідки найімовірніше виникнуть майбутні збої.",
    useCase:
      "Починаємо з ризиків постачання: фіксуйте, що насправді приїхало, відстежуйте специфічні для вашого бізнесу проблеми та накопичуйте надійну історію роботи з кожним постачальником.",
    cta: "Отримати ранній доступ",
    ctaLine: "Бізнес — це ризик. Працювати наосліп — необов’язково.",
    subject: "Ранній доступ до Armadillo",
    footer: "© 2026 Armadillo",
    footerTagline: "Захисний шар для ваших операцій.",
    featuresLabel: "Можливості Armadillo",
    illustrationTitle: "Структурована візуалізація операційних ризиків Armadillo",
    illustrationDesc:
      "Стриманий профіль броненосця з сегментованим панциром, маркерами даних і сигналами ризику.",
    features: [
      {
        icon: ClipboardCheck,
        title: "Фіксуйте, що сталося насправді",
        body: "Записуйте поставки, затримки, недостачі, брак, фото, коментарі та власні критерії перевірки просто з телефона.",
      },
      {
        icon: Gauge,
        title: "Визначайте ризики по-своєму",
        body: "Відстежуйте те, що важливо саме для вашого бізнесу: пошкоджену упаковку, неправильні характеристики, відсутні сертифікати, невідповідний колір або температуру під час приймання.",
      },
      {
        icon: History,
        title: "Перетворюйте історію на рішення",
        body: "Бачте, які постачальники, товари та умови роботи регулярно створюють затримки, втрати, переробку й приховані витрати.",
      },
    ],
  },
};

function getInitialLanguage() {
  if (typeof window === "undefined") return "en";
  return window.sessionStorage.getItem("armadillo-language") === "uk" ? "uk" : "en";
}

function ArmadilloIllustration({ text }) {
  return (
    <svg
      className="shell-illustration"
      viewBox="0 0 520 390"
      role="img"
      aria-labelledby="armadilloTitle armadilloDesc"
    >
      <title id="armadilloTitle">{text.illustrationTitle}</title>
      <desc id="armadilloDesc">{text.illustrationDesc}</desc>
      <defs>
        <linearGradient id="shellGradient" x1="90" x2="410" y1="70" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d9a441" />
          <stop offset="1" stopColor="#b86b48" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#4a2d1e" floodOpacity=".16" />
        </filter>
      </defs>
      <path className="halo" d="M101 304C49 244 61 154 126 98c70-61 183-72 260-23 68 43 91 135 47 201-49 72-151 82-221 73-45-6-82-20-111-45Z" />
      <g filter="url(#softShadow)">
        <path className="body" d="M72 248c14-92 89-157 190-163 100-5 176 47 185 119 8 71-53 116-155 126-97 10-190-19-220-82Z" />
        <path className="shell" d="M105 233c14-72 75-122 157-126 80-4 142 36 150 93 7 57-43 94-125 103-78 8-153-15-182-70Z" />
        <path className="face" d="M383 197c38 1 67 20 68 48 1 23-20 41-52 44-30 3-54-11-60-35-6-25 11-58 44-57Z" />
        <circle cx="415" cy="237" r="5" fill="#2b211a" />
        <path d="M435 255c-10 9-21 10-34 3" fill="none" stroke="#2b211a" strokeWidth="6" strokeLinecap="round" />
        <path className="tail" d="M98 247c-35-7-56 6-68 32 35 3 62-6 82-25" />
        <path className="leg" d="M173 309c-5 21 8 35 31 34" />
        <path className="leg" d="M311 304c-4 21 9 34 32 33" />
        <path className="band" d="M165 131c-26 41-31 99-15 158" />
        <path className="band" d="M222 110c-27 48-31 118-12 188" />
        <path className="band" d="M281 110c-24 51-23 121 4 186" />
        <path className="band" d="M336 131c-16 45-9 103 20 151" />
        <path className="checkCard" d="M118 91h96a20 20 0 0 1 20 20v50a20 20 0 0 1-20 20h-96a20 20 0 0 1-20-20v-50a20 20 0 0 1 20-20Z" />
        <path className="check" d="m126 136 18 18 38-45" />
        <path className="line" d="M190 122h28M190 148h20" />
      </g>
      <circle className="accentDot dotOne" cx="432" cy="111" r="10" />
      <circle className="accentDot dotTwo" cx="81" cy="152" r="7" />
    </svg>
  );
}

function LanguageSwitcher({ language, onChange }) {
  return (
    <div className="language-switcher" role="group" aria-label="Language">
      {["en", "uk"].map((code) => (
        <button
          key={code}
          type="button"
          className={language === code ? "active" : ""}
          aria-pressed={language === code}
          onClick={() => onChange(code)}
        >
          {code === "en" ? "EN" : "UA"}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const text = copy[language];
  const mailto = useMemo(
    () => `mailto:chimerum@icloud.com?subject=${encodeURIComponent(text.subject)}`,
    [text.subject],
  );

  useEffect(() => {
    document.documentElement.lang = language === "uk" ? "uk" : "en";
    document.title = text.title;
    document.querySelector("meta[name='description']")?.setAttribute("content", text.description);
    window.sessionStorage.setItem("armadillo-language", language);
  }, [language, text]);

  return (
    <main className="page-shell">
      <LanguageSwitcher language={language} onChange={setLanguage} />

      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="badge">{text.badge}</p>
          <h1 id="page-title">{text.headline}</h1>
          <p className="lede">{text.supporting}</p>
          <p className="use-case">{text.useCase}</p>
          <div className="actions">
            <a className="primary-action" href={mailto}>
              <Mail aria-hidden="true" size={20} />
              <span>{text.cta}</span>
              <ArrowRight aria-hidden="true" size={20} />
            </a>
            <p>{text.ctaLine}</p>
          </div>
        </div>
        <div className="hero-art">
          <ArmadilloIllustration text={text} />
        </div>
      </section>

      <section className="features" aria-label={text.featuresLabel}>
        {text.features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article className="feature" key={feature.title}>
              <span className="feature-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <h2>{feature.title}</h2>
              <p>{feature.body}</p>
            </article>
          );
        })}
      </section>

      <footer className="site-footer">
        <p>{text.footer}</p>
        <p>{text.footerTagline}</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
