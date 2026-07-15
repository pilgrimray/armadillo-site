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
        <linearGradient id="shellGradient" x1="122" y1="103" x2="394" y2="277" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d9a441" />
          <stop offset="1" stopColor="#b86b48" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#4a2d1e" floodOpacity=".14" />
        </filter>
      </defs>
      <path className="halo" d="M84 288c-43-61-28-146 39-192 76-52 196-49 270 3 62 44 76 125 33 184-51 70-161 77-237 60-44-10-80-28-105-55Z" />
      <g filter="url(#softShadow)">
        <path className="visualBase" d="M82 252c21-84 91-139 181-144 90-5 160 36 184 101 15 42-9 78-63 96-52 18-133 19-198 1-55-15-91-34-104-54Z" />
        <path className="shellPanel panelOne" d="M126 240c15-55 56-93 112-107 6 55-1 111-21 166-43-8-76-28-91-59Z" />
        <path className="shellPanel panelTwo" d="M226 130c35-9 73-6 107 8-22 48-30 101-23 158-32 10-66 11-98 4 8-57 12-113 14-170Z" />
        <path className="shellPanel panelThree" d="M337 140c43 21 75 58 84 99-16 24-43 42-78 52-15-51-16-101-6-151Z" />
        <path className="profileLine" d="M81 252c26-94 107-153 207-147 89 5 151 55 162 121 6 38-19 70-70 87-61 20-157 15-224-12-38-15-63-32-75-49Z" />
        <path className="headMark" d="M403 220c35 4 58 20 62 45-22 17-56 22-87 12 9-20 17-38 25-57Z" />
        <path className="tailMark" d="M97 248c-28 0-49 11-65 33 29 1 53-6 73-22" />
        <path className="segmentLine" d="M177 151c-19 38-25 82-17 132M253 120c-16 55-18 114-6 177M332 138c-13 48-11 97 7 147" />
        <path className="dataCard" d="M112 81h108a18 18 0 0 1 18 18v56a18 18 0 0 1-18 18H112a18 18 0 0 1-18-18V99a18 18 0 0 1 18-18Z" />
        <path className="dataCheck" d="m121 127 20 20 42-50" />
        <path className="dataLine" d="M193 113h30M193 140h22" />
      </g>
      <circle className="riskSignal signalOne" cx="430" cy="115" r="10" />
      <circle className="riskSignal signalTwo" cx="76" cy="157" r="7" />
      <circle className="riskSignal signalThree" cx="450" cy="305" r="5" />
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
