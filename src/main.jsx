import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ClipboardCheck, Gauge, History, Mail } from "lucide-react";
import "./styles.css";

const features = [
  {
    icon: ClipboardCheck,
    title: "Log deliveries in seconds",
    body: "Record dates, quantities, defects, photos, and notes right where the delivery happens.",
  },
  {
    icon: Gauge,
    title: "Track what matters to you",
    body: "Create your own checks—from damaged packaging to the wrong color, missing documents, or temperature at receipt.",
  },
  {
    icon: History,
    title: "Spot recurring problems early",
    body: "See which suppliers delay, underdeliver, or create hidden costs before the same issue happens again.",
  },
];

function ArmadilloIllustration() {
  return (
    <svg
      className="shell-illustration"
      viewBox="0 0 520 390"
      role="img"
      aria-labelledby="armadilloTitle armadilloDesc"
    >
      <title id="armadilloTitle">Friendly armadillo shell illustration</title>
      <desc id="armadilloDesc">
        A warm shell-inspired armadillo mark with layered bands and small delivery check details.
      </desc>
      <defs>
        <linearGradient id="shellGradient" x1="90" x2="410" y1="70" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d9a441" />
          <stop offset="1" stopColor="#b76545" />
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

function App() {
  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="badge">COMING SOON</p>
          <h1 id="page-title">Know which suppliers you can actually rely on.</h1>
          <p className="lede">
            Armadillo helps small teams record deliveries from a phone, track the issues that
            matter to their business, and turn everyday supplier history into clear performance
            and risk insights.
          </p>
          <div className="actions">
            <a className="primary-action" href="mailto:chimerum@icloud.com?subject=Armadillo%20early%20access">
              <Mail aria-hidden="true" size={20} />
              <span>Get early access</span>
              <ArrowRight aria-hidden="true" size={20} />
            </a>
            <p>Supplier tracking for small businesses, without enterprise bloat.</p>
          </div>
        </div>
        <div className="hero-art" aria-hidden="false">
          <ArmadilloIllustration />
        </div>
      </section>

      <section className="features" aria-label="Armadillo features">
        {features.map((feature) => {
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
        <p>&copy; 2026 Armadillo</p>
        <p>A protective layer for your supply operations.</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
