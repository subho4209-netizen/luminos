@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: "Bebas Neue", "Arial Narrow", sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

* {
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

html {
  scroll-behavior: auto; /* Lenis handles this */
}

body {
  background: #050506;
  color: #ece7df;
  font-family: var(--font-body);
  overflow-x: hidden;
}

::selection {
  background: #e8623a;
  color: #050506;
}

/* Lenis */
html.lenis,
html.lenis body {
  height: auto;
}
.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}
.lenis.lenis-stopped {
  overflow: hidden;
}

/* thin scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #0a0a0d;
}
::-webkit-scrollbar-thumb {
  background: #22222c;
  border-radius: 99px;
}

@layer components {
  .container-x {
    @apply mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16;
  }

  .display {
    font-family: var(--font-display);
    letter-spacing: 0.005em;
    line-height: 0.88;
    text-transform: uppercase;
  }

  .eyebrow {
    @apply font-mono text-[11px] uppercase tracking-[0.32em] text-muted;
  }

  .text-grade {
    @apply bg-grade bg-clip-text text-transparent;
  }

  .hairline {
    @apply border-t border-white/10;
  }

  .glass {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .btn-primary {
    @apply relative inline-flex items-center gap-3 overflow-hidden rounded-full
      bg-bone px-7 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em]
      text-ink-950 transition-transform duration-300 hover:scale-[1.02];
  }

  .btn-ghost {
    @apply inline-flex items-center gap-3 rounded-full border border-white/15
      px-7 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em]
      text-bone transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.04];
  }
}

/* film grain overlay */
.grain::after {
  content: "";
  position: fixed;
  inset: -50%;
  z-index: 60;
  pointer-events: none;
  opacity: 0.045;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E");
  animation: grain 8s steps(6) infinite;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  .grain::after {
    animation: none;
  }
}
