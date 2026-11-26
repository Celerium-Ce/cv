const base = process.env.NODE_ENV === "production" ? "/cv" : "";

const education = {
  school: "Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)",
  where: "New Delhi, India",
  degree:
    "B.Tech. in Computer Science and Engineering, CGPA: 9.4/10 (through 6th semester)",
  when: "2023 – 2027 (expected)",
  coursework:
    "Selected coursework (A/A+): Computational Complexity, Theory of Computation, Analysis and Design of Algorithms, Modern Algorithm Design, Graph Theory, Probabilistic Methods in Combinatorics, Quantum Computing, Quantum Cryptography. In progress: Randomized Algorithms, Stochastic Processes and Applications.",
};

const research = [
  {
    title: "Online Steiner Forest",
    when: "Aug 2026 – present",
    with: "Advisor: Dr. Syamantak Das, IIIT-Delhi",
    bullets: [
      "Showed that the greedy algorithm is O(log k)-competitive on planar graphs, compared with Θ(log k log log k) in general metrics (Gholami et al., 2026); write-up in progress.",
      "Showed that greedy is O(D log α log k)-competitive on metrics of doubling dimension D in which every pair has contraction at most α.",
    ],
  },
  {
    title: "Quantum Linear-Algebraic Graph Algorithms",
    when: "Jan 2026 – present",
    with: "B.Tech. thesis, advisor: Dr. Debajyoti Bera, IIIT-Delhi",
    bullets: [
      "Designing graph algorithms that use quantum linear-algebraic techniques to achieve speedups.",
      "Designed an approximate triangle-counting algorithm based on a block encoding of the adjacency matrix.",
    ],
  },
  {
    title: "Quantum Breadth-First Search",
    when: "Jul 2025 – Dec 2025",
    with: "Advisor: Dr. Debajyoti Bera, IIIT-Delhi",
    bullets: [
      "Designed a circuit-level quantum BFS with explicit oracle constructions, analysed in gate depth rather than query complexity.",
      "Analysed the practical limitations of implementing the quantum BFS of Ambainis and Špalek at the circuit level, in particular the gate cost of the oracles it assumes.",
    ],
  },
  {
    title: "Research Intern",
    when: "May 2025 – Dec 2025",
    with: "IBM Research India. Mentors: Dr. Dhinakaran Vinayagamurthy, Dhiraj Madan",
    bullets: [
      "Studied quantum error correction (stabilizer and tensor-network codes) and reinforcement-learning approaches to code discovery.",
    ],
  },
];

const talks = [
  {
    title: "Poster: Quantum Linear-Algebraic Graph Algorithms, IIIT-Delhi",
    when: "May 2026",
  },
];

const teaching = [
  {
    title:
      "Teaching Assistant, Graph Theory, IIIT-Delhi. Instructor: Dr. Manuj Mukherjee",
    when: "Winter 2026",
  },
];

const industry = [
  {
    role: "Software Engineer Intern",
    org: "Microsoft",
    where: "Hyderabad, India",
    when: "May 2026 – Jul 2026",
    bullets: [
      "Built a distributed batch-inference system for AI workloads, used by four production services; it achieved 2–5× higher throughput and 3–4× lower latency than the managed service it replaced.",
    ],
  },
];

const honours = [
  {
    title: "Dean's Academic List, IIIT-Delhi",
    when: "2023–24, 2024–25, 2025–26",
  },
  {
    title: "IBM Qiskit Global Summer School, completed with Excellence",
    when: "2024, 2025",
  },
];

const activities = [
  {
    title: "Events team, Undergraduate Research Club, IIIT-Delhi",
    when: "2024 – present",
  },
  { title: "Debating, IIIT-Delhi", when: "" },
];

const skills =
  "Python, C++, JavaScript, SQL; Qiskit, LaTeX, Node.js, Next.js, Supabase";

function Section({ label, id, children }) {
  return (
    <section id={id} className="mt-14 scroll-mt-10">
      <h2 className="label mb-5">{label}</h2>
      {children}
    </section>
  );
}

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#research", label: "Research" },
  { href: "#talks", label: "Talks" },
  { href: "#teaching", label: "Teaching" },
  { href: "#industry", label: "Industry" },
  { href: "#honours", label: "Honours" },
  { href: "#activities", label: "Activities" },
  { href: "#skills", label: "Skills" },
  { href: "#elsewhere", label: "Elsewhere" },
];

function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Section navigation">
      {NAV_LINKS.map((link) => (
        <a key={link.href} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

// Deterministic pseudo-random so server and client render the same stars.
function seeded(seed) {
  let x = seed;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

const rand = seeded(7);
const STAR_TOP = 20;
const STAR_BOTTOM = 330;
const stars = Array.from({ length: 600 }, (_, i) => {
  const y = STAR_TOP + rand() * (STAR_BOTTOM - STAR_TOP);
  const depth = (y - STAR_TOP) / (STAR_BOTTOM - STAR_TOP); // 0 near top, 1 near bottom
  const x = rand() * 1200;
  const r = 0.3 + rand() * 0.9;
  // A sparse, faint floor so a few stars show up near the Elsewhere text
  // too, well below the density of the main field further down.
  const floor = rand() * 0.14;
  const o = floor + 0.78 * rand() * depth;
  return {
    x,
    y,
    r,
    o,
    twinkle: i % 11 === 0 ? `d${(i % 3) + 1}` : null,
  };
}).slice(0, 450);

const CLOUD_TOP = 15;
const CLOUD_BOTTOM = 245;
// Below this, clouds sit low enough to clear even a wrapped multi-line
// paragraph on a narrow phone, so they never need the text-clearing mask.
const CLOUD_SAFE_Y = 150;
// Each cloud gets its own lobe layout (jittered from a base template) so
// they read as individual shapes instead of one blob scaled up and down.
const CLOUD_LOBE_TEMPLATE = [
  { cx: 18, cy: 20, rx: 26, ry: 11 },
  { cx: 0, cy: 15, rx: 15, ry: 12 },
  { cx: 16, cy: 6, rx: 19, ry: 16 },
  { cx: 34, cy: 10, rx: 16, ry: 13 },
  { cx: 47, cy: 17, rx: 12, ry: 10 },
];
function makeCloudLobes() {
  return CLOUD_LOBE_TEMPLATE.map((l) => ({
    cx: l.cx + (rand() - 0.5) * 12,
    cy: l.cy + (rand() - 0.5) * 7,
    rx: l.rx * (0.75 + rand() * 0.5),
    ry: l.ry * (0.75 + rand() * 0.5),
  }));
}
const clouds = Array.from({ length: 16 }, () => {
  const y = CLOUD_TOP + rand() * (CLOUD_BOTTOM - CLOUD_TOP);
  const depth = (y - CLOUD_TOP) / (CLOUD_BOTTOM - CLOUD_TOP); // 0 far/small, 1 near/large
  return {
    x: rand() * 1200,
    y,
    s: 0.5 + depth * 0.55 + rand() * 0.2,
    o: 0.45 + depth * 0.35 + rand() * 0.1,
    // Most clouds sit behind the peaks; a minority drift in front of them.
    front: rand() < 0.3,
    lobes: makeCloudLobes(),
    // Slow, slightly randomized side-to-side drift so the sky doesn't feel
    // static, without the clouds visibly crossing the whole scene.
    driftDur: 30 + rand() * 30,
    driftDelay: -rand() * 40,
    driftAmp: 5 + rand() * 7,
  };
});
const cloudsNearText = clouds.filter((c) => c.y < CLOUD_SAFE_Y);
const cloudsClear = clouds.filter((c) => c.y >= CLOUD_SAFE_Y);
const cloudsClearBack = cloudsClear.filter((c) => !c.front);
const cloudsClearFront = cloudsClear.filter((c) => c.front);
const cloudsNearTextBack = cloudsNearText.filter((c) => !c.front);
const cloudsNearTextFront = cloudsNearText.filter((c) => c.front);

// Near (foreground) foothill ridge: a smoothed random walk rather than a
// repeating sine shape, so hill height and spacing vary irregularly like a
// real tree-lined ridgeline instead of looking machine-drawn.
const ridgeRand = seeded(13);
const RIDGE_SEGMENTS = 60;
const RIDGE_BASE = 390;
const ridgeWalk = [];
let walkY = 0;
for (let i = 0; i <= RIDGE_SEGMENTS; i++) {
  walkY += (ridgeRand() - 0.5) * 12;
  walkY = Math.max(-26, Math.min(26, walkY));
  ridgeWalk.push(walkY);
}
const nearRangePath =
  "M" +
  ridgeWalk
    .map((v, i) => {
      const prev = ridgeWalk[Math.max(0, i - 1)];
      const next = ridgeWalk[Math.min(ridgeWalk.length - 1, i + 1)];
      const smoothed = (prev + v + next) / 3;
      const x = (i / RIDGE_SEGMENTS) * 1200;
      const y = RIDGE_BASE + smoothed + (ridgeRand() - 0.5) * 7;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" L") +
  " L1200 420 L0 420 Z";

function Cloud({ x, y, s, o, lobes, driftDur, driftDelay, driftAmp }) {
  return (
    <g
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})`}
      className="fill-[var(--cloud)]"
      opacity={o.toFixed(2)}
      filter="url(#cloud-blur)"
    >
      <g
        className="cloud-drift"
        style={{
          animationDuration: `${driftDur.toFixed(1)}s`,
          animationDelay: `${driftDelay.toFixed(1)}s`,
          "--drift-amp": `${driftAmp.toFixed(1)}px`,
        }}
      >
        {lobes.map((l, i) => (
          <ellipse
            key={i}
            cx={l.cx.toFixed(1)}
            cy={l.cy.toFixed(1)}
            rx={l.rx.toFixed(1)}
            ry={l.ry.toFixed(1)}
          />
        ))}
      </g>
    </g>
  );
}

function Sky() {
  return (
    <>
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="star-glow" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        <g className="stars-group">
          {stars.map((st, i) => (
            <g key={i}>
              {st.twinkle && (
                <circle
                  cx={st.x.toFixed(1)}
                  cy={st.y.toFixed(1)}
                  r={(st.r * 2.4).toFixed(2)}
                  fill="#f3efe4"
                  opacity={(st.o * 0.3).toFixed(2)}
                  filter="url(#star-glow)"
                />
              )}
              <circle
                cx={st.x.toFixed(1)}
                cy={st.y.toFixed(1)}
                r={st.r.toFixed(2)}
                fill="#f3efe4"
                opacity={st.o.toFixed(2)}
                className={st.twinkle ? `twinkle ${st.twinkle}` : undefined}
              />
            </g>
          ))}
        </g>
      </svg>
      {/* Clouds low enough to always clear the text, any window width/wrap.
          Rendered behind the mountains, like the bulk of real cloud cover. */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="clouds-layer absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="cloud-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.8" />
          </filter>
        </defs>
        {cloudsClearBack.map((c, i) => (
          <Cloud key={i} {...c} />
        ))}
      </svg>
      {/* Clouds near the text: a separate element so the clearing mask below
          resolves against real CSS pixels (an inner <g> would mask against
          SVG user space), kept clear of the text column at any width. */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="clouds-layer clouds-layer-near-text absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        {cloudsNearTextBack.map((c, i) => (
          <Cloud key={i} {...c} />
        ))}
      </svg>
      {/* Mountains: keep true proportions (crop the sides) instead of
          stretching like the stars/clouds layers, which don't show the
          distortion the way a jagged skyline silhouette would. */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        {/* far range: traced from a real sunrise photo of the range (pixel
            skyline extracted via a luminance threshold between sky and
            silhouette, then rescaled) rather than hand-drawn, so the
            jagged edges match an actual Himalayan horizon */}
        <path
          d="M0 238 L5 238 L11 232 L16 226 L22 220 L27 220 L33 228 L38 230 L44 236 L49 248 L55 257 L60 267 L66 275 L71 275 L77 279 L82 283 L88 265 L93 257 L99 259 L104 257 L110 255 L115 257 L121 265 L126 279 L132 283 L137 285 L143 289 L148 289 L154 289 L159 291 L165 295 L170 303 L176 307 L181 307 L187 307 L192 303 L197 301 L203 295 L208 291 L214 287 L219 287 L225 291 L230 295 L236 299 L241 303 L247 303 L252 301 L258 301 L263 293 L269 299 L274 301 L280 309 L285 311 L291 311 L296 309 L302 303 L307 297 L313 295 L318 295 L324 301 L329 301 L335 305 L340 307 L346 313 L351 322 L357 328 L362 328 L368 330 L373 326 L379 328 L384 334 L389 336 L395 340 L400 342 L406 344 L411 340 L417 336 L422 334 L428 332 L433 336 L439 340 L444 340 L450 340 L455 338 L461 342 L466 344 L472 338 L477 342 L483 344 L488 348 L494 348 L499 348 L505 350 L510 348 L516 344 L521 336 L527 330 L532 322 L538 311 L543 301 L549 297 L554 297 L560 293 L565 289 L571 283 L576 287 L581 287 L587 283 L592 281 L598 281 L603 281 L609 279 L614 277 L620 263 L625 252 L631 244 L636 242 L642 244 L647 255 L653 261 L658 269 L664 271 L669 275 L675 283 L680 291 L686 297 L691 303 L697 307 L702 309 L708 313 L713 315 L719 315 L724 311 L730 307 L735 307 L741 307 L746 305 L752 299 L757 295 L763 293 L768 281 L773 275 L779 273 L784 279 L790 283 L795 289 L801 297 L806 297 L812 291 L817 289 L823 285 L828 291 L834 295 L839 299 L845 297 L850 299 L856 301 L861 295 L867 293 L872 293 L878 299 L883 299 L889 295 L894 291 L900 285 L905 279 L911 283 L916 289 L922 293 L927 297 L933 293 L938 293 L944 291 L949 289 L955 287 L960 283 L965 283 L971 283 L976 287 L982 287 L987 289 L993 287 L998 285 L1004 283 L1009 279 L1015 275 L1020 271 L1026 267 L1031 263 L1037 269 L1042 273 L1048 269 L1053 265 L1059 263 L1064 261 L1070 257 L1075 255 L1081 252 L1086 248 L1092 246 L1097 244 L1103 242 L1108 242 L1114 240 L1119 238 L1125 236 L1130 236 L1136 234 L1141 234 L1147 238 L1152 242 L1157 246 L1163 248 L1168 250 L1174 252 L1179 255 L1185 261 L1190 267 L1196 271 L1200 271 L1200 420 L0 420 Z"
          className="fill-[var(--mtn-far)]"
        />
        {/* near range: lower, irregular foothill ridge */}
        <path d={nearRangePath} className="fill-[var(--mtn-near)]" />
      </svg>
      {/* A minority of clouds drift in front of the peaks instead of
          behind them, for a bit of depth. */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="clouds-layer absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        {cloudsClearFront.map((c, i) => (
          <Cloud key={i} {...c} />
        ))}
      </svg>
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="clouds-layer clouds-layer-near-text absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        {cloudsNearTextFront.map((c, i) => (
          <Cloud key={i} {...c} />
        ))}
      </svg>
    </>
  );
}

export default function Page() {
  return (
    <>
    <SiteNav />
    <main className="mx-auto max-w-[680px] px-6 pt-16 sm:pt-24">
      <header className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[34px] leading-tight font-semibold tracking-tight">
            Mohammad Umar
          </h1>
          <p className="meta mt-2">
            Final-year B.Tech. in Computer Science, IIIT-Delhi
          </p>
          <p className="meta mt-4 flex flex-wrap gap-x-5 gap-y-1">
            <a href="mailto:umar23324@iiitd.ac.in">Email</a>
            <a href={`${base}/static/Mohammad_Umar_CV.pdf`}>CV</a>
            <a href="https://github.com/Celerium-Ce">GitHub</a>
          </p>
        </div>
        <img
          src={`${base}/static/pfp.png`}
          alt="Mohammad Umar"
          width={560}
          height={660}
          className="h-40 w-[136px] rounded-2xl object-cover grayscale-[15%] sm:h-52 sm:w-[176px]"
        />
      </header>

      <Section label="About" id="about">
        <p>
          I am a final-year undergraduate in Computer Science at IIIT-Delhi,
          where I am working with Dr. Debajyoti Bera and Dr. Syamantak Das.
        </p>
        <p className="mt-4">
          I am interested in theoretical computer science, particularly
          quantum complexity theory, randomized algorithms, computational
          complexity (including hardness of approximation), quantum
          algorithms, and online, streaming and approximation algorithms,
          especially for graph problems.
        </p>
        <p className="mt-4">
          I am applying to research master&apos;s and PhD programs for Fall
          2027.
        </p>
      </Section>

      <Section label="Education" id="education">
        <div className="flex items-baseline justify-between gap-4">
          <span>{education.school}</span>
          <span className="meta shrink-0">{education.when}</span>
        </div>
        <p className="meta mt-0.5">{education.where}</p>
        <p className="mt-2">{education.degree}</p>
        <p className="meta mt-2">{education.coursework}</p>
      </Section>

      <Section label="Research" id="research">
        <ul className="space-y-7">
          {research.map((r) => (
            <li key={r.title}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold">{r.title}</h3>
                <span className="meta shrink-0">{r.when}</span>
              </div>
              <p className="meta mt-0.5">{r.with}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {r.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Talks and Posters" id="talks">
        <ul className="space-y-3">
          {talks.map((t) => (
            <li
              key={t.title}
              className="flex items-baseline justify-between gap-4"
            >
              <span>{t.title}</span>
              <span className="meta shrink-0">{t.when}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Teaching" id="teaching">
        <ul className="space-y-3">
          {teaching.map((t) => (
            <li
              key={t.title}
              className="flex items-baseline justify-between gap-4"
            >
              <span>{t.title}</span>
              <span className="meta shrink-0">{t.when}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Industry Experience" id="industry">
        <ul className="space-y-7">
          {industry.map((e) => (
            <li key={e.role}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold">{e.role}</h3>
                <span className="meta shrink-0">{e.when}</span>
              </div>
              <p className="meta mt-0.5">
                {e.org}, {e.where}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {e.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Honours and Schools" id="honours">
        <ul className="space-y-3">
          {honours.map((h) => (
            <li
              key={h.title}
              className="flex items-baseline justify-between gap-4"
            >
              <span>{h.title}</span>
              <span className="meta shrink-0">{h.when}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Activities" id="activities">
        <ul className="space-y-3">
          {activities.map((a) => (
            <li
              key={a.title}
              className="flex items-baseline justify-between gap-4"
            >
              <span>{a.title}</span>
              {a.when && <span className="meta shrink-0">{a.when}</span>}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Skills" id="skills">
        <p>{skills}</p>
      </Section>

    </main>
    <section id="elsewhere" className="night relative mt-14 overflow-hidden scroll-mt-10">
      <Sky />
      <div className="relative mx-auto max-w-[680px] px-6 pb-56">
        <h2 className="label night-label mb-5">Elsewhere</h2>
        <p className="night-text">
          Away from the desk I trek in the Himalaya, most recently Kedarkantha
          and Bhrigu Lake, and play tennis.
        </p>
      </div>
    </section>
    <p className="meta updated-badge">Updated November 2026</p>
    </>
  );
}
