"use client";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  createContext,
  useContext,
} from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useInView,
  useReducedMotion,
  animate,
  AnimatePresence,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  TOKENS — bold colour blocks, ink outlines, warm paper              */
/*  All text sits in ink, so every colour below stays readable.        */
/* ------------------------------------------------------------------ */
const INK = "#16140F";
const PAPER = "#FFF8EC";
const MUTED = "#4F4A3F";

const COLORS = [
  "#FF6A45", // tomato
  "#FFC933", // sunshine
  "#5BB5FF", // sky
  "#3DDC97", // mint
  "#B79CFF", // lilac
  "#FF8FB8", // pink
];

const PalCtx = createContext({ pal: (i) => COLORS[i % COLORS.length], shuffle: () => {} });
const usePal = () => useContext(PalCtx);

const NAV = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const EMAIL = "salonimaheshwari2113@gmail.com";
const PHONE = "+91 7568305343";
const GITHUB = "https://github.com/salonimaheshwarii";
const LINKEDIN = "https://www.linkedin.com/in/saloni-maheshwari-756830";

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */
const EXPLORING = ["AI agents", "MCP servers", "Kubernetes", "Terraform", "AWS Bedrock", "Next.js"];

const TECH = [
  "React", "Next.js", "Node.js", "TypeScript", "AWS", "AWS Bedrock",
  "AI agents", "MCP", "Kubernetes", "Docker", "Terraform", "GitHub Actions",
  "Angular", "Vue.js", "Tailwind CSS",
];

const STATS = [
  { to: 3, suffix: "+", label: "Years building cloud-native platforms" },
  { to: 5, suffix: "", label: "AWS environments migrated" },
  { to: 9.2, decimals: 1, suffix: "", label: "CGPA, BTech Computer Science" },
  { to: 1, suffix: "", label: "Hackathon win, SIH 2022" },
];

const CAPABILITIES = [
  "React and Next.js", "Node.js", "Real-time collaboration", "AI agents",
  "MCP servers", "AWS", "Kubernetes", "Terraform", "CI/CD", "Team leadership",
];

const PROJECTS = [
  {
    title: "Wube",
    kind: "Desktop app",
    description:
      "A multi-cluster Kubernetes management platform with an AI assistant. A cross-platform desktop app with an integrated terminal for kubectl, a Monaco-based YAML editor, real-time log streaming and a query panel to filter, search and correlate cluster events. The AI copilot generates YAML and Helm manifests from editor context.",
    tags: ["Kubernetes", "Desktop app", "Monaco editor", "AI copilot", "Helm"],
    href: "https://wube.io",
  },
  {
    title: "Eventify",
    kind: "Full-stack",
    description:
      "An artist event and ticketing platform built with React and Node.js, featuring role-based authentication and admin approval workflows, with Razorpay payments and AWS S3 for secure transactions and media storage.",
    tags: ["React", "Node.js", "RBAC", "Razorpay", "AWS S3"],
  },
  {
    title: "Clipify",
    kind: "Open source",
    description:
      "A privacy-focused cross-device sharing tool that transfers text over local Wi-Fi via the server IP. I designed and built its frontend.",
    tags: ["HTML", "Go", "Frontend design", "Local network"],
    href: "https://github.com/lovepurohit/clipify",
  },
  {
    title: "WebShot",
    kind: "Chrome extension",
    description:
      "A Chrome extension that auto-scrolls a page and stitches a full-page screenshot into a single downloadable image.",
    tags: ["Chrome extensions", "JavaScript", "Browser APIs"],
    href: "https://github.com/salonimaheshwarii/WebShot",
  },
];

const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    company: "EY GDS",
    period: "Jan 2026 — Present",
    badge: "Promoted",
    description:
      "Promoted after delivering a real-time collaborative multi-cloud architecture platform with a generative-AI copilot, and a Cloud Foundry to AWS migration. Now leading a team of 5-6 engineers on the Digital SDLC platform, and working on AI agents and MCP servers.",
    tools: ["React", "Next.js", "Node.js", "AWS", "OIDC", "WebSockets", "AI agents", "MCP"],
    impact: [
      "Led a team of 5-6 engineers delivering end-to-end features on the Digital SDLC platform, including release automation and real-time multi-user collaboration",
      "Built the frontend of a multi-cloud target-state architecture platform where users collaborate live, and upload current-state architectures or RSA documents to generate target-state designs at 70-80% accuracy",
      "Worked on AI agent development, extending the platform's generative-AI features into agentic workflows",
      "Built MCP servers that expose platform capabilities as tools for AI agents",
      "Implemented OIDC-based authentication for secure sign-in across multiple products on the platform",
      "Built server patching capabilities so teams can patch different servers from the platform",
    ],
  },
  {
    role: "Software Engineer",
    company: "EY GDS",
    period: "Dec 2024 — Dec 2025",
    description:
      "Joined to modernize the Digital SDLC (DSDLC) platform, adding AI assistance and moving it off legacy infrastructure.",
    tools: ["AWS Bedrock", "AWS", "Docker", "Terraform", "CI/CD"],
    impact: [
      "Integrated a generative-AI copilot using AWS Bedrock into the architecture platform to help users design and refine target-state architectures",
      "Migrated the legacy DSDLC platform from Cloud Foundry to AWS across 5 environments using Docker, Terraform and CI/CD pipelines",
    ],
  },
  {
    role: "Junior Software Engineer",
    company: "KansoCloud",
    period: "Jul 2023 — Dec 2024",
    description:
      "Developed high-performance web applications and led a UI/UX redesign, while contributing to cloud migrations on AWS.",
    tools: ["React.js", "Redux Toolkit", "Next.js", "Vue.js", "AWS", "Terraform"],
    impact: [
      "Developed high-performance web applications with React.js, Redux Toolkit and Next.js",
      "Led the UI/UX redesign of a Vue.js application, standardizing components for usability and consistency",
      "Built and deployed backend services on AWS; contributed to CI/CD pipelines and Terraform-based infrastructure during cloud migrations",
    ],
  },
  {
    role: "Web Developer",
    company: "Lakebrains Technologies",
    period: "Apr 2023 — Jul 2023",
    description: "Built responsive React applications and shipped browser extensions.",
    tools: ["React.js", "Chrome extensions", "Browser APIs"],
    impact: [
      "Built responsive React applications",
      "Shipped Chrome extensions using browser APIs to automate workflows",
    ],
  },
];

const SKILLS = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "C/C++", "SQL", "HTML5", "CSS3"] },
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "Angular", "Vue.js", "Redux Toolkit", "Vite", "Webpack", "Tailwind CSS", "Material UI", "Ant Design", "Bootstrap", "PrimeNG"],
  },
  {
    group: "Backend and architecture",
    items: ["Node.js", "REST APIs", "Microservices", "WebSockets", "Real-time collaboration", "Role-based access control", "OIDC / SSO"],
  },
  {
    group: "Cloud, AI and DevOps",
    items: ["AWS", "AWS Bedrock", "AI agents", "MCP servers", "Docker", "Terraform", "GitHub Actions", "CI/CD", "Kubernetes", "Linux"],
  },
  {
    group: "Testing and tools",
    items: ["Jest", "Playwright", "Cucumber", "Robot", "Unit and E2E testing", "Git", "GitHub", "GitHub Copilot", "Chrome extensions"],
  },
];
// palette slots used for skill cards (skips slot 3, which is the section background)
const SKILL_SLOTS = [0, 1, 2, 4, 5];

const CERTS = [
  { name: "GitHub Copilot", issuer: "Microsoft" },
  { name: "Python for Everybody", issuer: "Coursera" },
  { name: "React Basics", issuer: "Meta" },
  { name: "MySQL Basics", issuer: "MySQL" },
];

/* ------------------------------------------------------------------ */
/*  SHAPES — draggable geometric stickers (pure SVG)                   */
/* ------------------------------------------------------------------ */
const starPoints = (n, R, r) =>
  Array.from({ length: n * 2 }, (_, k) => {
    const a = (Math.PI * k) / n - Math.PI / 2;
    const rad = k % 2 ? r : R;
    return `${(50 + rad * Math.cos(a)).toFixed(2)},${(50 + rad * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
const STAR = starPoints(12, 46, 34);

const ShapeSvg = ({ type, color }) => {
  const s = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" };
  switch (type) {
    case "star":
      return <polygon points={STAR} fill={color} {...s} />;
    case "flower":
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle
              key={a}
              cx={(50 + 24 * Math.cos((a * Math.PI) / 180)).toFixed(2)}
              cy={(50 + 24 * Math.sin((a * Math.PI) / 180)).toFixed(2)}
              r="19"
              fill={color}
              {...s}
            />
          ))}
          <circle cx="50" cy="50" r="24" fill={color} />
        </g>
      );
    case "half":
      return <path d="M6 72 A44 44 0 0 1 94 72 Z" fill={color} {...s} />;
    case "triangle":
      return <polygon points="50,8 94,88 6,88" fill={color} {...s} />;
    case "ring":
      return (
        <g fill="none">
          <circle cx="50" cy="50" r="34" stroke={INK} strokeWidth="22" />
          <circle cx="50" cy="50" r="34" stroke={color} strokeWidth="16" />
        </g>
      );
    case "squiggle":
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M8 50 Q22 20 36 50 T64 50 T92 50" stroke={INK} strokeWidth="16" />
          <path d="M8 50 Q22 20 36 50 T64 50 T92 50" stroke={color} strokeWidth="9" />
        </g>
      );
    case "plus":
      return <path d="M38 8H62V38H92V62H62V92H38V62H8V38H38Z" fill={color} {...s} />;
    default:
      return <circle cx="50" cy="50" r="42" fill={color} {...s} />;
  }
};

const Shape = ({ type, color, size = 64, className = "", floatBy = 10, delay = 0, drag = true }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute ${drag ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"} ${className}`}
      style={{ width: size, height: size }}
      drag={drag}
      dragMomentum={false}
      whileDrag={{ scale: 1.15, zIndex: 60 }}
      whileHover={drag ? { scale: 1.1, rotate: 8 } : undefined}
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full"
        animate={reduce ? undefined : { y: [0, -floatBy, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <ShapeSvg type={type} color={color} />
        </svg>
      </motion.div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  PRIMITIVES                                                         */
/* ------------------------------------------------------------------ */
const Arrow = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const Eyebrow = ({ no, children, color, dark = false }) => (
  <div className="flex items-center gap-3 f-mono text-xs uppercase tracking-[0.18em]" style={{ color: dark ? PAPER : INK }}>
    <span className="grid h-7 min-w-7 place-items-center rounded-full border-2 px-2" style={{ background: color, borderColor: INK, color: INK }}>
      {no}
    </span>
    <span>{children}</span>
  </div>
);

const Pill = ({ children, color = "#fff", className = "" }) => (
  <span
    className={`inline-block rounded-full border-2 px-3 py-1 text-sm font-medium leading-none ${className}`}
    style={{ background: color, borderColor: INK, color: INK }}
  >
    {children}
  </span>
);

const Highlight = ({ children, color }) => (
  <mark
    className="rounded-lg px-2 text-inherit"
    style={{ background: color, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}
  >
    {children}
  </mark>
);

const Button = ({ href, variant = "solid", children, hoverColor, ...rest }) => {
  const solid = variant === "solid";
  return (
    <motion.a
      href={href}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 px-6 py-3 text-sm font-bold"
      style={{ borderColor: INK, background: solid ? INK : "transparent", color: solid ? PAPER : INK }}
      whileHover={{ y: -3, rotate: -1.5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 14 }}
      {...rest}
    >
      <span
        className="absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
        style={{ background: hoverColor }}
        aria-hidden="true"
      />
      <span className="relative flex items-center gap-2 transition-colors duration-300 group-hover:!text-[#16140F]">
        {children}
      </span>
    </motion.a>
  );
};

const CountUp = ({ to, suffix = "", decimals = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (l) => setV(decimals ? Number(l.toFixed(decimals)) : Math.round(l)),
    });
    return () => c.stop();
  }, [inView, to, decimals]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
};

// Wavy edge between two colour sections
const Wave = ({ bg, fill, flip = false }) => (
  <div style={{ background: bg, lineHeight: 0 }} aria-hidden="true">
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-8 w-full md:h-14" style={flip ? { transform: "scaleY(-1)" } : undefined}>
      <path d="M0,40 C180,90 360,-10 540,40 S900,90 1080,40 S1300,0 1440,40 L1440,80 L0,80 Z" fill={fill} />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/*  GLOBAL STYLES                                                      */
/* ------------------------------------------------------------------ */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap');
    html { scroll-behavior: smooth; }
    .f-sans  { font-family: 'Inter Tight', system-ui, sans-serif; }
    .f-serif { font-family: 'Instrument Serif', Georgia, serif; }
    .f-mono  { font-family: 'JetBrains Mono', ui-monospace, monospace; }
    section[id] { scroll-margin-top: 64px; }
    ::selection { background: ${INK}; color: ${PAPER}; }
    @keyframes ping-soft { 0% { transform: scale(1); opacity: .6 } 100% { transform: scale(2.6); opacity: 0 } }
    .ping-soft { animation: ping-soft 1.8s ease-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      .ping-soft { animation: none; }
    }
  `}</style>
);

/* ------------------------------------------------------------------ */
/*  HEADER                                                             */
/* ------------------------------------------------------------------ */
const ShuffleButton = ({ compact = false }) => {
  const { shuffle } = usePal();
  return (
    <motion.button
      onClick={shuffle}
      className="flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-bold"
      style={{ borderColor: INK, background: "#fff" }}
      whileHover={{ y: -2, rotate: -2 }}
      whileTap={{ scale: 0.92, rotate: 6 }}
      aria-label="Shuffle colours"
    >
      <span className="flex -space-x-1">
        {COLORS.slice(0, 4).map((c, i) => (
          <span key={i} className="h-3.5 w-3.5 rounded-full border" style={{ background: c, borderColor: INK }} />
        ))}
      </span>
      {!compact && <span>Shuffle colours</span>}
    </motion.button>
  );
};

const useActiveSection = (ids) => {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
};

const Header = () => {
  const { pal } = usePal();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b-2 backdrop-blur-md"
        style={{ background: "rgba(255,248,236,0.88)", borderColor: INK }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="flex items-center gap-2.5 font-bold" onClick={() => setOpen(false)}>
            <motion.span
              className="grid h-9 w-9 place-items-center rounded-full border-2 f-serif text-lg italic"
              style={{ background: pal(0), borderColor: INK }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              S
            </motion.span>
            <span className="hidden sm:inline">Saloni Maheshwari</span>
          </a>

          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center gap-1 text-sm font-semibold">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="relative block rounded-full px-4 py-2">
                    {active === n.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border-2"
                        style={{ background: pal(1), borderColor: INK }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ShuffleButton />
            </div>
            <button
              className="rounded-full border-2 px-4 py-1.5 text-sm font-bold lg:hidden"
              style={{ borderColor: INK, background: pal(1) }}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <motion.div
          className="absolute -bottom-[3px] left-0 h-[3px] w-full origin-left"
          style={{
            scaleX,
            background: `linear-gradient(90deg, ${COLORS.join(",")})`,
          }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto px-5 pb-10 pt-24"
            style={{ background: pal(1) }}
            initial={{ clipPath: "circle(0% at 90% 4%)" }}
            animate={{ clipPath: "circle(150% at 90% 4%)" }}
            exit={{ clipPath: "circle(0% at 90% 4%)" }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + 0.06 * i }}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="f-serif flex items-center gap-4 border-b-2 py-3 text-5xl"
                    style={{ borderColor: INK }}
                  >
                    <span className="f-mono grid h-8 w-8 place-items-center rounded-full border-2 text-xs not-italic" style={{ background: pal(i + 2), borderColor: INK }}>
                      {i + 1}
                    </span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10">
              <ShuffleButton />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */
const Letters = ({ text }) => {
  const { pal } = usePal();
  return text.split("").map((ch, i) => (
    <motion.span
      key={i}
      className="inline-block cursor-default rounded-xl transition-colors duration-150"
      whileHover={{ y: -12, rotate: i % 2 ? 5 : -5 }}
      onHoverStart={(e) => {
        const el = e.target;
        if (el && el.style) el.style.background = pal(i);
      }}
      onHoverEnd={(e) => {
        const el = e.target;
        if (el && el.style) el.style.background = "transparent";
      }}
      transition={{ type: "spring", stiffness: 450, damping: 14 }}
    >
      {ch}
    </motion.span>
  ));
};

const Monogram = () => {
  const { pal, shuffle } = usePal();
  const reduce = useReducedMotion();
  return (
    <button onClick={shuffle} className="group relative mx-auto block aspect-square w-60 sm:w-72 lg:w-[22rem]" aria-label="Shuffle colours">
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        aria-hidden="true"
      >
        <defs>
          <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text fontSize="11" className="f-mono uppercase" fill={INK} fontWeight="500">
          <textPath href="#ring" textLength="505" lengthAdjust="spacing">
            Senior engineer · Full-stack · Cloud · AI agents ·
          </textPath>
        </text>
      </motion.svg>

      <span className="absolute inset-[18%] translate-x-2 translate-y-2 rounded-full" style={{ background: INK }} />
      <motion.span
        className="absolute inset-[18%] grid place-items-center rounded-full border-2"
        style={{ background: pal(0), borderColor: INK }}
        whileHover={{ x: -3, y: -3, rotate: -6 }}
        whileTap={{ x: 4, y: 4 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <span className="f-serif text-7xl italic leading-none sm:text-8xl lg:text-9xl">SM</span>
      </motion.span>

      <Shape type="star" color={pal(1)} size={56} className="-right-1 top-6" drag={false} />
      <Shape type="flower" color={pal(5)} size={48} className="bottom-8 -left-1" drag={false} delay={1} />
    </button>
  );
};

const Hero = () => {
  const { pal } = usePal();
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % EXPLORING.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative px-5 pb-16 pt-32 md:px-8 md:pt-40">
      {/* Draggable sticker shapes */}
      <Shape type="squiggle" color={pal(3)} size={96} className="right-[4%] top-24 hidden sm:block" />
      <Shape type="triangle" color={pal(2)} size={56} className="left-[44%] top-28 hidden md:block" delay={0.6} />
      <Shape type="plus" color={pal(4)} size={44} className="bottom-10 left-[40%] hidden md:block" delay={1.2} />
      <Shape type="half" color={pal(1)} size={72} className="bottom-6 right-[6%] hidden lg:block" delay={0.3} />
      <Shape type="ring" color={pal(5)} size={52} className="left-3 top-28 sm:hidden" delay={0.9} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto]">
        <div className="relative z-10">
          <motion.div
            className="mb-8 inline-flex items-center gap-3 rounded-full border-2 px-4 py-2 f-mono text-xs uppercase tracking-widest"
            style={{ borderColor: INK, background: pal(3) }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="ping-soft absolute inset-0 rounded-full" style={{ background: INK }} />
              <span className="relative h-2.5 w-2.5 rounded-full" style={{ background: INK }} />
            </span>
            Open to new opportunities
          </motion.div>

          <h1 className="font-extrabold leading-[0.9] tracking-tight" style={{ fontSize: "clamp(3.4rem, 12vw, 10rem)" }}>
            <span className="block overflow-hidden px-1 pb-2">
              <motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Letters text="Saloni" />
              </motion.span>
            </span>
            <span className="block overflow-hidden px-1 pb-3">
              <motion.span
                className="f-serif relative isolate block w-fit font-normal italic"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.span
                  className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.38em] origin-left rounded-md"
                  style={{ background: pal(1) }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                />
                Maheshwari
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed md:text-xl"
            style={{ color: MUTED }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Senior Software Engineer at EY GDS. I build real-time, cloud-native platforms with React, Node.js and AWS, and lately AI agents and MCP servers too.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            <span className="f-mono text-xs uppercase tracking-widest" style={{ color: MUTED }}>
              Currently exploring
            </span>
            <span
              className="relative inline-flex h-9 min-w-[9.5rem] items-center overflow-hidden rounded-full border-2 px-4 text-sm font-bold transition-colors duration-300"
              style={{ background: pal(i + 2), borderColor: INK }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={EXPLORING[i]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {EXPLORING[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.div className="mt-10 flex flex-wrap gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
            <Button href="#work" hoverColor={pal(1)}>
              View work <Arrow />
            </Button>
            <Button href="#contact" variant="outline" hoverColor={pal(5)}>
              Get in touch
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="relative z-10 pb-4"
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 110, damping: 14 }}
        >
          <Monogram />
        </motion.div>
      </div>
    </section>
  );
};

const Band = ({ color, textColor = INK, reverse = false, rotate, duration = 34 }) => {
  const { pal } = usePal();
  const reduce = useReducedMotion();
  const items = [...TECH, ...TECH];
  return (
    <div
      className="-mx-4 overflow-hidden border-y-2 py-4"
      style={{ background: color, borderColor: INK, transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={reduce ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {items.map((t, i) => (
          <span key={i} className="f-serif flex items-center gap-8 text-3xl italic md:text-5xl" style={{ color: textColor }}>
            {t}
            <span className="h-3 w-3 rotate-45 border-2" style={{ background: pal(i + 1), borderColor: textColor === INK ? INK : PAPER }} />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const Marquee = () => {
  const { pal } = usePal();
  return (
    <div className="relative overflow-hidden py-10">
      <Band color={pal(4)} rotate={-1.5} />
      <div className="-mt-3">
        <Band color={INK} textColor={PAPER} reverse rotate={1.2} duration={40} />
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */
const About = () => {
  const { pal } = usePal();
  return (
    <>
      <Wave bg={PAPER} fill={pal(1)} />
      <section id="about" className="relative" style={{ background: pal(1) }}>
        <Shape type="flower" color={pal(5)} size={70} className="right-[5%] top-4 hidden md:block" />
        <Shape type="triangle" color={pal(2)} size={46} className="left-[3%] bottom-24 hidden lg:block" delay={0.8} />

        <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pb-32">
          <Eyebrow no="01" color="#fff">About</Eyebrow>

          <Reveal className="mt-8">
            <p className="f-serif max-w-5xl text-4xl leading-[1.12] sm:text-5xl md:text-6xl lg:text-7xl">
              I love turning <Highlight color={pal(5)}>complex ideas</Highlight> into
              simple, beautiful, <Highlight color={pal(2)}>functional</Highlight> web
              experiences.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid max-w-4xl gap-6 text-lg md:grid-cols-2" >
            <p style={{ color: INK }}>
              With 3+ years across full-stack, cloud-native platforms, I was promoted to Senior Software Engineer at EY GDS, where I lead a team of 5-6 engineers and build with React, Next.js, Node.js and AWS, along with AI agents and MCP servers.
            </p>
            <p style={{ color: INK }}>
              Outside of work I contribute to open source and share what I
              learn on stage, including an Angular 101 talk at Redefine
              Possible 2025.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2.5">
            {CAPABILITIES.map((c, i) => (
              <motion.span
                key={c}
                whileHover={{ y: -4, rotate: i % 2 ? 3 : -3, backgroundColor: pal(i + 2) }}
                className="cursor-default rounded-full border-2 bg-white px-4 py-2 text-sm font-semibold"
                style={{ borderColor: INK }}
              >
                {c}
              </motion.span>
            ))}
          </Reveal>

          <dl className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                className="rounded-3xl border-2 p-5 md:p-6"
                style={{ background: pal(i + 2 === 3 ? 3 : i + 2), borderColor: INK }}
                initial={{ opacity: 0, y: 30, rotate: i % 2 ? 3 : -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: "spring", stiffness: 160, damping: 16 }}
                whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
              >
                <dd className="f-serif text-6xl leading-none md:text-7xl" style={{ order: 1 }}>
                  <CountUp to={s.to} suffix={s.suffix} decimals={s.decimals} />
                </dd>
                <dt className="mt-3 text-sm font-semibold">{s.label}</dt>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  WORK                                                               */
/* ------------------------------------------------------------------ */
const Work = () => {
  const { pal } = usePal();
  const [hovered, setHovered] = useState(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28 });
  const y = useSpring(my, { stiffness: 260, damping: 28 });

  const onMove = useCallback(
    (e) => {
      const w = 280;
      const px = e.clientX + 28 + w > window.innerWidth ? e.clientX - w - 28 : e.clientX + 28;
      mx.set(px);
      my.set(e.clientY - 100);
    },
    [mx, my]
  );

  const p = hovered !== null ? PROJECTS[hovered] : null;
  const projectColor = (i) => pal(i + 2);

  return (
    <>
      <Wave bg={pal(1)} fill={PAPER} />
      <section id="work" style={{ background: PAPER }}>
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pb-32">
          <Eyebrow no="02" color={pal(5)}>Selected work</Eyebrow>
          <Reveal className="mt-8">
            <h2 className="f-serif text-5xl leading-none sm:text-6xl md:text-8xl">
              Things I have <em className="relative inline-block"><Highlight color={pal(3)}>built</Highlight></em>
            </h2>
          </Reveal>

          <ul className="mt-14 space-y-4" onMouseMove={onMove} onMouseLeave={() => setHovered(null)}>
            {PROJECTS.map((pr, i) => (
              <li key={pr.title}>
                <motion.a
                  href={pr.href}
                  target={pr.href ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-3 rounded-3xl border-2 bg-white p-5 transition-colors duration-200 md:gap-x-8 md:p-7"
                  style={{ borderColor: INK }}
                  whileHover={{ y: -6, backgroundColor: projectColor(i), boxShadow: `6px 6px 0 0 ${INK}` }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                >
                  <span
                    className="f-mono grid h-10 w-10 place-items-center rounded-full border-2 text-sm font-bold md:h-12 md:w-12"
                    style={{ background: projectColor(i), borderColor: INK }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-3xl font-extrabold tracking-tight md:text-5xl">{pr.title}</h3>
                    <p className="mt-3 max-w-xl" style={{ color: INK }}>
                      {pr.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
                      {pr.tags.map((t) => (
                        <Pill key={t}>{t}</Pill>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="f-mono hidden text-xs font-bold uppercase tracking-widest sm:inline">{pr.kind}</span>
                    <span
                      className="grid h-11 w-11 place-items-center rounded-full border-2 bg-white text-xl transition-transform duration-300 group-hover:rotate-45 md:h-14 md:w-14"
                      style={{ borderColor: INK }}
                    >
                      {pr.href ? (
                        <Arrow className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                      ) : (
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: INK }} />
                      )}
                    </span>
                  </div>
                </motion.a>
              </li>
            ))}
          </ul>
        </div>

        <AnimatePresence>
          {p && (
            <motion.div
              className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[280px] overflow-hidden rounded-3xl border-2 lg:block"
              style={{ x, y, background: INK, borderColor: INK }}
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="p-6" style={{ background: projectColor(hovered) }}>
                <div className="f-serif text-8xl italic leading-none">{p.title[0]}</div>
                <div className="f-mono mt-4 text-[11px] font-bold uppercase tracking-widest">{p.kind}</div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  EXPERIENCE                                                         */
/* ------------------------------------------------------------------ */
const Experience = () => {
  const { pal } = usePal();
  const [open, setOpen] = useState(0);
  return (
    <>
      <Wave bg={PAPER} fill={pal(2)} />
      <section id="experience" className="relative" style={{ background: pal(2) }}>
        <Shape type="star" color={pal(1)} size={74} className="right-[6%] top-6 hidden md:block" />
        <Shape type="ring" color={pal(5)} size={56} className="bottom-20 left-[3%] hidden lg:block" delay={0.7} />

        <div className="mx-auto max-w-5xl px-5 pb-24 pt-10 md:px-8 md:pb-32">
          <Eyebrow no="03" color="#fff">Experience</Eyebrow>
          <Reveal className="mt-8">
            <h2 className="f-serif text-5xl leading-none sm:text-6xl md:text-8xl">
              Where I have <Highlight color="#fff">worked</Highlight>
            </h2>
          </Reveal>

          <ul className="mt-14 space-y-5">
            {EXPERIENCE.map((e, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={e.role + e.company}
                  className="overflow-hidden rounded-3xl border-2 bg-white"
                  style={{ borderColor: INK, boxShadow: isOpen ? `8px 8px 0 0 ${INK}` : `0 0 0 0 ${INK}` }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.08 }}
                  animate={{ y: isOpen ? -4 : 0 }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-4 p-5 text-left md:p-7"
                  >
                    <span className="block">
                      <span className="mb-3 inline-block f-mono rounded-full border-2 px-3 py-1 text-xs font-bold uppercase tracking-widest" style={{ background: pal(i + 3), borderColor: INK }}>
                        {e.period}
                      </span>
                      {e.badge && (
                        <span className="mb-3 ml-2 inline-block f-mono rounded-full border-2 px-3 py-1 text-xs font-bold uppercase tracking-widest" style={{ background: INK, color: PAPER, borderColor: INK }}>
                          {e.badge}
                        </span>
                      )}
                      <span className="block text-2xl font-extrabold tracking-tight md:text-4xl">{e.role}</span>
                      <span className="f-serif mt-1 block text-xl italic md:text-2xl">{e.company}</span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 text-3xl leading-none transition-colors group-hover:bg-[#FFC933]"
                      style={{ borderColor: INK, background: isOpen ? pal(1) : "#fff" }}
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 border-t-2 border-dashed px-5 pb-7 pt-6 md:grid-cols-2 md:px-7" style={{ borderColor: INK }}>
                          <div>
                            <p className="leading-relaxed">{e.description}</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {e.tools.map((t, ti) => (
                                <Pill key={t} color={pal(ti + 1)}>{t}</Pill>
                              ))}
                            </div>
                          </div>
                          <ul className="space-y-3">
                            {e.impact.map((it, ii) => (
                              <li key={it} className="flex gap-3 font-medium">
                                <span className="mt-1.5 h-3 w-3 shrink-0 rotate-45 border-2" style={{ background: pal(ii + 2), borderColor: INK }} />
                                {it}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  SKILLS + RECOGNITION                                               */
/* ------------------------------------------------------------------ */
const Skills = () => {
  const { pal } = usePal();
  const reduce = useReducedMotion();
  return (
    <>
      <Wave bg={pal(2)} fill={pal(3)} />
      <section id="skills" className="relative" style={{ background: pal(3) }}>
        <Shape type="plus" color={pal(1)} size={50} className="right-[5%] top-6 hidden md:block" />
        <Shape type="squiggle" color={pal(4)} size={90} className="left-[2%] top-40 hidden xl:block" delay={0.5} />

        <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pb-32">
          <Eyebrow no="04" color="#fff">Skills</Eyebrow>
          <Reveal className="mt-8">
            <h2 className="f-serif text-5xl leading-none sm:text-6xl md:text-8xl">
              Tools of the <Highlight color="#fff">trade</Highlight>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s, gi) => (
              <motion.div
                key={s.group}
                className="rounded-3xl border-2 p-6"
                style={{ background: pal(SKILL_SLOTS[gi]), borderColor: INK }}
                initial={{ opacity: 0, y: 30, rotate: gi % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: gi * 0.06, type: "spring", stiffness: 150, damping: 16 }}
                whileHover={{ y: -6, rotate: gi % 2 ? -1 : 1, boxShadow: `6px 6px 0 0 ${INK}` }}
              >
                <div className="mb-5 flex items-baseline justify-between">
                  <h3 className="text-2xl font-extrabold tracking-tight">{s.group}</h3>
                  <span className="f-mono text-xs font-bold">{String(s.items.length).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <motion.span
                      key={it}
                      whileHover={{ y: -3, backgroundColor: INK, color: PAPER }}
                      className="cursor-default rounded-full border-2 bg-white px-3 py-1.5 text-sm font-semibold"
                      style={{ borderColor: INK }}
                    >
                      {it}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Recognition card fills the last grid slot */}
            <motion.div
              className="relative overflow-hidden rounded-3xl border-2 p-6 sm:col-span-2 lg:col-span-1"
              style={{ background: INK, borderColor: INK, color: PAPER }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <motion.div
                className="absolute -right-8 -top-8 h-36 w-36"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 18, ease: "linear", repeat: Infinity }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <ShapeSvg type="star" color={pal(1)} />
                </svg>
              </motion.div>
              <span className="f-mono relative text-xs uppercase tracking-widest opacity-70">Recognition</span>
              <p className="f-serif relative mt-16 text-4xl italic leading-tight">Smart India Hackathon 2022 winner</p>
              <p className="relative mt-2 text-sm opacity-80">Software Edition, Department of Science and Technology</p>
            </motion.div>
          </div>

          <Reveal className="mt-20">
            <div className="grid gap-4 rounded-3xl border-2 bg-white p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:p-8" style={{ borderColor: INK }}>
              <span className="f-mono text-xs font-bold uppercase tracking-widest">Education</span>
              <div>
                <p className="text-2xl font-extrabold tracking-tight">BTech, Computer Science</p>
                <p className="f-serif text-xl italic">Geetanjali Institute of Technical Studies, Udaipur, Rajasthan</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Pill color={pal(1)}>2020 — 2024</Pill>
                <Pill color={pal(5)}>CGPA 9.2</Pill>
              </div>
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal>
              <h3 className="f-serif text-4xl md:text-5xl">Certificates</h3>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CERTS.map((c, i) => (
                <motion.div
                  key={c.name}
                  className="flex min-h-[9rem] flex-col justify-between rounded-3xl border-2 bg-white p-5"
                  style={{ borderColor: INK }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5, backgroundColor: pal(SKILL_SLOTS[i]) }}
                >
                  <span className="f-mono text-xs font-bold uppercase tracking-widest">{c.issuer}</span>
                  <span className="text-xl font-extrabold leading-tight">{c.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  CONTACT                                                            */
/* ------------------------------------------------------------------ */
const Contact = () => {
  const { pal } = usePal();
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const links = [
    { label: "GitHub", value: "salonimaheshwarii", href: GITHUB, slot: 1 },
    { label: "LinkedIn", value: "saloni-maheshwari", href: LINKEDIN, slot: 2 },
    { label: "Phone", value: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}`, slot: 5 },
  ];

  return (
    <>
      <Wave bg={pal(3)} fill={INK} />
      <section id="contact" className="relative" style={{ background: INK, color: PAPER }}>
        <Shape type="star" color={pal(1)} size={80} className="right-[6%] top-8 hidden md:block" />
        <Shape type="flower" color={pal(5)} size={60} className="bottom-40 left-[3%] hidden lg:block" delay={0.7} />
        <Shape type="triangle" color={pal(2)} size={50} className="right-[18%] bottom-32 hidden lg:block" delay={1.1} />

        <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 md:px-8">
          <Eyebrow no="05" color={pal(1)} dark>Contact</Eyebrow>

          <Reveal>
            <h2 className="mt-8 font-extrabold leading-[0.95] tracking-tight" style={{ fontSize: "clamp(3rem, 9.5vw, 8.5rem)" }}>
              Let&apos;s make
              <br />
              something{" "}
              <span className="f-serif font-normal italic" style={{ color: pal(1) }}>worth</span>{" "}
              <span className="f-serif font-normal italic" style={{ color: pal(5) }}>shipping.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 flex flex-col gap-5 md:flex-row md:items-center">
            <a href={`mailto:${EMAIL}`} className="group relative break-all text-xl font-bold sm:text-2xl md:text-4xl">
              {EMAIL}
              <span className="absolute -bottom-1 left-0 h-1 w-full origin-left scale-x-0 rounded transition-transform duration-300 group-hover:scale-x-100" style={{ background: pal(3) }} />
            </a>
            <motion.button
              onClick={copy}
              className="f-mono w-fit rounded-full border-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
              style={{ background: pal(3), borderColor: PAPER, color: INK }}
              whileHover={{ y: -3, rotate: -2 }}
              whileTap={{ scale: 0.92 }}
              aria-live="polite"
            >
              {copied ? "Copied" : "Copy email"}
            </motion.button>
          </Reveal>

          <ul className="mt-16 grid gap-4 sm:grid-cols-3">
            {links.map((l, i) => (
              <motion.li key={l.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <motion.a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-3xl border-2 p-5"
                  style={{ background: pal(l.slot), borderColor: PAPER, color: INK }}
                  whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16 }}
                >
                  <span className="min-w-0">
                    <span className="f-mono block text-xs font-bold uppercase tracking-widest">{l.label}</span>
                    <span className="mt-1 block truncate text-lg font-bold">{l.value}</span>
                  </span>
                  <Arrow className="shrink-0 text-2xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </motion.a>
              </motion.li>
            ))}
          </ul>

          <div className="f-mono mt-16 flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center" style={{ borderColor: "rgba(255,248,236,0.25)" }}>
            <span className="opacity-70">© {new Date().getFullYear()} Saloni Maheshwari</span>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="uppercase tracking-widest opacity-70 transition-opacity hover:opacity-100">
              Back to top ↑
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
const Portfolio = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("portfolio-palette"));
      if (Number.isInteger(saved)) setOffset(((saved % COLORS.length) + COLORS.length) % COLORS.length);
    } catch {}
  }, []);

  const shuffle = useCallback(() => {
    setOffset((o) => {
      const next = (o + 1) % COLORS.length;
      try {
        localStorage.setItem("portfolio-palette", String(next));
      } catch {}
      return next;
    });
  }, []);

  const pal = useCallback((i) => COLORS[(((i + offset) % COLORS.length) + COLORS.length) % COLORS.length], [offset]);

  return (
    <PalCtx.Provider value={{ pal, shuffle }}>
      <div className="f-sans min-h-screen overflow-x-clip" style={{ background: PAPER, color: INK }}>
        <GlobalStyles />
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:px-4 focus:py-2"
          style={{ background: INK, color: PAPER }}
        >
          Skip to content
        </a>
        <Header />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Work />
          <Experience />
          <Skills />
        </main>
        <Contact />
      </div>
    </PalCtx.Provider>
  );
};

export default Portfolio;