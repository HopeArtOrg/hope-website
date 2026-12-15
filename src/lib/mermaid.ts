import type { Mermaid } from "mermaid";

export function clampMermaidScale(value: number) {
  return Math.min(Math.max(value, 0.5), 3);
}

export function shouldLoadMermaid(codeBlockCount: number, diagramCount: number): boolean {
  return codeBlockCount > 0 || diagramCount > 0;
}

let mermaidLoader: Promise<Mermaid> | null = null;
let renderQueue: Promise<void> = Promise.resolve();

function loadMermaid() {
  mermaidLoader ??= import("mermaid").then((module) => module.default);

  return mermaidLoader;
}

function setupMermaidZoom(wrapper: HTMLElement) {
  let isDown = false;
  let startX: number;
  let scrollLeft: number;
  let scrollTop: number;
  let startY: number;
  let currentScale = 1.1;
  let initialPinchDistance = 0;

  wrapper.setAttribute("data-zoom-initialized", "true");

  wrapper.addEventListener("mousedown", (e) => {
    isDown = true;
    wrapper.classList.add("active");
    startX = e.pageX - wrapper.offsetLeft;
    startY = e.pageY - wrapper.offsetTop;
    scrollLeft = wrapper.scrollLeft;
    scrollTop = wrapper.scrollTop;
  });

  wrapper.addEventListener("mouseleave", () => {
    isDown = false;
  });

  wrapper.addEventListener("mouseup", () => {
    isDown = false;
  });

  wrapper.addEventListener("mousemove", (e) => {
    if (!isDown) {
      return;
    }

    e.preventDefault();
    const x = e.pageX - wrapper.offsetLeft;
    const y = e.pageY - wrapper.offsetTop;
    const walkX = (x - startX) * 2;
    const walkY = (y - startY) * 2;
    wrapper.scrollLeft = scrollLeft - walkX;
    wrapper.scrollTop = scrollTop - walkY;
  });

  wrapper.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const inner = wrapper.querySelector<HTMLElement>(".mermaid");

        if (!inner) return;
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        currentScale = clampMermaidScale(currentScale * delta);
        inner.style.transform = `scale(${currentScale})`;
      }
    },
    { passive: false },
  );

  wrapper.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        initialPinchDistance = Math.hypot(
          e.touches[0].pageX - e.touches[1].pageX,
          e.touches[0].pageY - e.touches[1].pageY,
        );
      }
    },
    { passive: true },
  );

  wrapper.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && initialPinchDistance > 0) {
        e.preventDefault();

        const currentDistance = Math.hypot(
          e.touches[0].pageX - e.touches[1].pageX,
          e.touches[0].pageY - e.touches[1].pageY,
        );

        const inner = wrapper.querySelector<HTMLElement>(".mermaid");

        if (!inner) return;
        const delta = currentDistance / initialPinchDistance;
        currentScale = clampMermaidScale(currentScale * delta);
        inner.style.transform = `scale(${currentScale})`;
        initialPinchDistance = currentDistance;
      }
    },
    { passive: false },
  );
}

async function renderMermaid() {
  const codeBlocks = document.querySelectorAll("pre > code.language-mermaid");
  const diagrams = document.querySelectorAll(".mermaid");

  if (!shouldLoadMermaid(codeBlocks.length, diagrams.length)) return;

  const mermaid = await loadMermaid();

  mermaid.initialize({
    startOnLoad: false,
    theme: document.documentElement.classList.contains("dark") ? "dark" : "neutral",
    fontFamily: "JetBrains Mono, monospace",
    securityLevel: "loose",
    flowchart: { useMaxWidth: false, htmlLabels: true },
    er: { useMaxWidth: false },
    sequence: { useMaxWidth: false },
  });

  for (const code of codeBlocks) {
    const pre = code.parentElement;

    if (!pre || pre.getAttribute("data-mermaid-processed")) {
      continue;
    }

    const content = code.textContent;
    const div = document.createElement("div");
    div.className =
      "mermaid-wrapper :uno: cursor-grab active:cursor-grabbing overflow-auto my-12 border border-border/20 rounded-xl bg-white/5 backdrop-blur-sm p-4";

    const inner = document.createElement("div");
    inner.className = "mermaid flex justify-center min-w-max origin-center py-8";
    inner.style.transform = "scale(1.1)";
    inner.textContent = content ?? "";

    div.appendChild(inner);
    pre.parentElement?.replaceChild(div, pre);
    pre.setAttribute("data-mermaid-processed", "true");
  }

  await mermaid.run();

  const wrappers = document.querySelectorAll<HTMLElement>(
    ".mermaid-wrapper:not([data-zoom-initialized])",
  );

  wrappers.forEach((wrapper) => setupMermaidZoom(wrapper));
}

function scheduleRenderMermaid() {
  renderQueue = renderQueue.then(renderMermaid).catch(() => {});
}

export function setupMermaid() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes" && mutation.attributeName === "class") {
        scheduleRenderMermaid();
      }
    }
  });

  observer.observe(document.documentElement, { attributes: true });

  scheduleRenderMermaid();
  document.addEventListener("astro:page-load", () => {
    scheduleRenderMermaid();
  });
}
