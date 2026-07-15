import { mkdir, rm, writeFile } from "node:fs/promises";

const hosting = `{
  "project_id": "appgprj_6a57cdfbce3c8191a73bf79bf78d6f2d"
}
`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Armadillo shell mark"><rect width="64" height="64" rx="18" fill="#f7efe3"/><path d="M12 40c3-15 14-24 29-24 8 0 14 5 14 12 0 13-11 20-26 20-8 0-14-3-17-8Z" fill="#b86b48"/><path d="M20 41c2-10 10-17 21-17 5 0 9 3 9 7 0 8-8 12-19 12-5 0-9-1-11-2Z" fill="#d8a33d"/><path d="M26 24c-3 4-4 10-3 18M34 22c-3 5-4 12-3 21M42 23c-3 5-4 11-3 18" fill="none" stroke="#2d2118" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>`;

const html = String.raw`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Armadillo is a mobile-first supplier tracking product for small businesses, helping teams log deliveries, define checks, and spot supplier risk early." />
    <title>Armadillo | Supplier Tracking Coming Soon</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <style>
      :root{color:#2c2119;background:#f8efe3;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}html{min-height:100%;background:radial-gradient(circle at 12% 14%,rgba(216,163,61,.16),transparent 28rem),radial-gradient(circle at 92% 10%,rgba(184,107,72,.12),transparent 25rem),#f8efe3}body{min-width:320px;min-height:100vh;margin:0}a{color:inherit}:focus-visible{outline:4px solid #8f4d36;outline-offset:5px}.page-shell{width:min(1180px,calc(100% - 32px));min-height:100vh;margin:0 auto;padding:28px 0 24px;display:grid;grid-template-rows:1fr auto auto;gap:30px}.hero{display:grid;grid-template-columns:minmax(0,1fr);align-items:center;gap:28px;padding-top:16px}.hero-copy{max-width:690px}.badge{width:fit-content;margin:0 0 18px;padding:9px 13px;border:1px solid rgba(44,33,25,.18);border-radius:999px;background:rgba(255,252,246,.62);color:#6d3b28;font-size:.75rem;font-weight:800;letter-spacing:.14em}h1{max-width:760px;margin:0;color:#251b15;font-size:clamp(3rem,13vw,5rem);line-height:.95;letter-spacing:0}.lede{max-width:620px;margin:22px 0 0;color:#564235;font-size:clamp(1.04rem,2.7vw,1.28rem);line-height:1.6}.actions{display:grid;gap:14px;margin-top:30px}.primary-action{width:fit-content;min-height:54px;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:16px 20px;border-radius:999px;background:#2c2119;color:#fff8ed;font-weight:800;text-decoration:none;box-shadow:0 16px 34px rgba(44,33,25,.22);transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease}.primary-action:hover{transform:translateY(-2px);background:#3a2a20;box-shadow:0 18px 40px rgba(44,33,25,.28)}.actions p{max-width:390px;margin:0;color:#735845;font-size:.96rem;line-height:1.5}.hero-art{min-height:252px;display:grid;place-items:center}.shell-illustration{width:min(100%,560px);height:auto;overflow:visible}.halo{fill:#fff9ef;stroke:rgba(44,33,25,.08);stroke-width:2}.body{fill:#3b2a20}.shell{fill:url("#shellGradient")}.face{fill:#c98159}.tail{fill:none;stroke:#3b2a20;stroke-width:18;stroke-linecap:round;stroke-linejoin:round}.leg{fill:none;stroke:#3b2a20;stroke-width:18;stroke-linecap:round}.band{fill:none;stroke:#f8efe3;stroke-width:13;stroke-linecap:round;opacity:.7}.checkCard{fill:#fffaf0;stroke:rgba(44,33,25,.14);stroke-width:2}.check{fill:none;stroke:#8f4d36;stroke-width:12;stroke-linecap:round;stroke-linejoin:round}.line{fill:none;stroke:#d8a33d;stroke-width:7;stroke-linecap:round}.accentDot{fill:#d8a33d}.dotTwo{fill:#b86b48}.features{display:grid;grid-template-columns:1fr;gap:12px}.feature{min-height:180px;padding:22px;border:1px solid rgba(44,33,25,.12);border-radius:28px 28px 18px 18px;background:linear-gradient(150deg,rgba(255,250,240,.9),rgba(247,239,227,.72)),repeating-linear-gradient(92deg,transparent 0 28px,rgba(216,163,61,.08) 28px 30px);box-shadow:0 16px 44px rgba(74,45,30,.08)}.feature-icon{width:46px;height:46px;display:inline-grid;place-items:center;border-radius:18px 18px 12px 12px;background:#d8a33d;color:#2c2119;box-shadow:inset 0 -7px 0 rgba(143,77,54,.18)}.feature h2{margin:18px 0 8px;color:#251b15;font-size:1.2rem;line-height:1.15;letter-spacing:0}.feature p{margin:0;color:#5f4a3d;line-height:1.56}.site-footer{display:flex;flex-direction:column;gap:8px;padding:12px 0 0;color:#69513f;font-size:.94rem}.site-footer p{margin:0}.icon{width:20px;height:20px;display:block}.feature-icon .icon{width:22px;height:22px}@media (min-width:720px){.page-shell{width:min(1180px,calc(100% - 56px));gap:44px;padding:42px 0 30px}.hero{grid-template-columns:minmax(0,1.03fr) minmax(320px,.86fr);gap:34px}.features{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.site-footer{flex-direction:row;justify-content:space-between;align-items:center}}@media (max-width:430px){.page-shell{width:min(100% - 24px,430px);padding-top:18px;gap:24px}h1{font-size:clamp(2.55rem,13vw,3.35rem)}.primary-action{width:100%}.hero-art{min-height:210px}.feature{min-height:0;padding:20px}}@media (prefers-reduced-motion:no-preference){.shell-illustration{animation:settle .7s ease-out both}.accentDot{animation:drift 4s ease-in-out infinite}}@keyframes settle{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
    </style>
  </head>
  <body>
    <main class="page-shell">
      <section class="hero" aria-labelledby="page-title">
        <div class="hero-copy">
          <p class="badge">COMING SOON</p>
          <h1 id="page-title">Know which suppliers you can actually rely on.</h1>
          <p class="lede">Armadillo helps small teams record deliveries from a phone, track the issues that matter to their business, and turn everyday supplier history into clear performance and risk insights.</p>
          <div class="actions">
            <a class="primary-action" href="mailto:chimerum@icloud.com?subject=Armadillo%20early%20access">
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Get early access</span>
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
            <p>Supplier tracking for small businesses, without enterprise bloat.</p>
          </div>
        </div>
        <div class="hero-art">
          <svg class="shell-illustration" viewBox="0 0 520 390" role="img" aria-labelledby="armadilloTitle armadilloDesc">
            <title id="armadilloTitle">Friendly armadillo shell illustration</title>
            <desc id="armadilloDesc">A warm shell-inspired armadillo mark with layered bands and small delivery check details.</desc>
            <defs><linearGradient id="shellGradient" x1="90" x2="410" y1="70" y2="300" gradientUnits="userSpaceOnUse"><stop stop-color="#d9a441"/><stop offset="1" stop-color="#b76545"/></linearGradient><filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#4a2d1e" flood-opacity=".16"/></filter></defs>
            <path class="halo" d="M101 304C49 244 61 154 126 98c70-61 183-72 260-23 68 43 91 135 47 201-49 72-151 82-221 73-45-6-82-20-111-45Z"/><g filter="url(#softShadow)"><path class="body" d="M72 248c14-92 89-157 190-163 100-5 176 47 185 119 8 71-53 116-155 126-97 10-190-19-220-82Z"/><path class="shell" d="M105 233c14-72 75-122 157-126 80-4 142 36 150 93 7 57-43 94-125 103-78 8-153-15-182-70Z"/><path class="face" d="M383 197c38 1 67 20 68 48 1 23-20 41-52 44-30 3-54-11-60-35-6-25 11-58 44-57Z"/><circle cx="415" cy="237" r="5" fill="#2b211a"/><path d="M435 255c-10 9-21 10-34 3" fill="none" stroke="#2b211a" stroke-width="6" stroke-linecap="round"/><path class="tail" d="M98 247c-35-7-56 6-68 32 35 3 62-6 82-25"/><path class="leg" d="M173 309c-5 21 8 35 31 34"/><path class="leg" d="M311 304c-4 21 9 34 32 33"/><path class="band" d="M165 131c-26 41-31 99-15 158"/><path class="band" d="M222 110c-27 48-31 118-12 188"/><path class="band" d="M281 110c-24 51-23 121 4 186"/><path class="band" d="M336 131c-16 45-9 103 20 151"/><path class="checkCard" d="M118 91h96a20 20 0 0 1 20 20v50a20 20 0 0 1-20 20h-96a20 20 0 0 1-20-20v-50a20 20 0 0 1 20-20Z"/><path class="check" d="m126 136 18 18 38-45"/><path class="line" d="M190 122h28M190 148h20"/></g><circle class="accentDot dotOne" cx="432" cy="111" r="10"/><circle class="accentDot dotTwo" cx="81" cy="152" r="7"/>
          </svg>
        </div>
      </section>
      <section class="features" aria-label="Armadillo features">
        <article class="feature"><span class="feature-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M9 5h6M9 11l2 2 4-5M7 4h10a2 2 0 0 1 2 2v13H5V6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h2>Log deliveries in seconds</h2><p>Record dates, quantities, defects, photos, and notes right where the delivery happens.</p></article>
        <article class="feature"><span class="feature-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M5 16a7 7 0 1 1 14 0M12 16l4-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h2>Track what matters to you</h2><p>Create your own checks—from damaged packaging to the wrong color, missing documents, or temperature at receipt.</p></article>
        <article class="feature"><span class="feature-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.25M4 4v6h6M12 8v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h2>Spot recurring problems early</h2><p>See which suppliers delay, underdeliver, or create hidden costs before the same issue happens again.</p></article>
      </section>
      <footer class="site-footer"><p>&copy; 2026 Armadillo</p><p>A protective layer for your supply operations.</p></footer>
    </main>
  </body>
</html>`;

const server = `const html = ${JSON.stringify(html)};
const favicon = ${JSON.stringify(favicon)};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.svg") {
      return new Response(favicon, {
        headers: {
          "content-type": "image/svg+xml; charset=utf-8",
          "cache-control": "public, max-age=3600"
        }
      });
    }

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=60"
      }
    });
  }
};
`;

await rm("dist", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await writeFile("dist/server/index.js", server);
await writeFile("dist/.openai/hosting.json", hosting);
await writeFile("dist/index.html", html);
await writeFile("dist/favicon.svg", favicon);
