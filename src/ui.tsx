import { useId, useLayoutEffect, useRef, type ReactNode, type SyntheticEvent } from "react";

// Photos that also have a 2200px version for large screens.
const WIDE_PHOTOS = new Set(["evening-house", "glazed-living", "studio", "towers"]);

// Keep the layout intact if a photo file is missing.
function markMissing(event: SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.parentElement?.classList.add("missing");
}

type PhotoProps = { name: string; alt: string; sizes?: string; className?: string; eager?: boolean };

export function Photo({ name, alt, sizes = "100vw", className = "", eager = false }: PhotoProps) {
  const widths = WIDE_PHOTOS.has(name) ? [640, 1400, 2200] : [640, 1400];

  return (
    <div key={name} className={`photo ${className}`}>
      <img
        sizes={sizes}
        srcSet={widths.map(w => `/images/${name}-${w}.webp ${w}w`).join(", ")}
        src={`/images/${name}-1400.webp`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={markMissing}
      />
    </div>
  );
}

export function Brand() {
  const titleId = useId();

  return (
    <a className="brand" href="#top">
      <svg className="brand-logo" viewBox="0 0 1038 314" role="img" aria-labelledby={titleId}>
        <title id={titleId}>INIZIO Sales and Solutions, back to top</title>
        <g className="logo-word">
          <path className="logo-i-stem" d="M46 81 V224" />
          <rect className="logo-dot" x="31" y="39" width="29" height="27" />
          <path className="logo-n" d="M134 48 L134 210 L203 159 M134 48 L371 210 L371 48 L301 99" />
          <path d="M450 40 V224" />
          <path d="M538 40 H664 L538 224 H664" />
          <path d="M741 40 V224" />
          <ellipse cx="908" cy="132" rx="84" ry="92" />
        </g>
        <text className="logo-tagline" x="27" y="291" textLength="984" lengthAdjust="spacing">
          <tspan>PRECISION </tspan><tspan className="logo-dot">.</tspan>
          <tspan> INNOVATION </tspan><tspan className="logo-dot">.</tspan>
          <tspan> PERFECTION </tspan><tspan className="logo-dot">.</tspan>
        </text>
      </svg>
    </a>
  );
}

const icons = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  close: "M6 6l12 12M18 6L6 18",
  menu: "M3 8h18M3 16h18",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  up: "M12 19V5M6 11l6-6 6 6",
  pause: "M9 6v12M15 6v12",
  play: "M8 5l11 7-11 7z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  pin: "M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  building: "M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4",
  home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  shop: "M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6",
  compass: "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM11 6.700L6 21M13 6.700L18 21M8.500 14q3.500 2.500 7 0"
};

export type IconName = keyof typeof icons;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

// Native modal dialog: focus stays inside, Escape closes, and focus returns to the trigger.
export function Dialog({ className, label, onClose, children }: { className: string; label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect closes the dialog while it is still in the page, so focus can be restored.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      {children}
    </dialog>
  );
}

// Elevation drawings: dashed lines point towards the hinged side.
export function OpeningDiagram({ kind }: { kind: "sliding" | "casement" | "tilt" | "top" | "fixed" | "fold" }) {
  return (
    <svg className="diagram" viewBox="0 0 120 90" aria-hidden="true">
      <rect x="18" y="12" width="84" height="66" />
      {kind === "sliding" && <><path d="M60 12V78" /><path className="accent" d="M28 45H50M43 39l7 6-7 6M92 45H70M77 39l-7 6 7 6" /></>}
      {kind === "casement" && <><path className="dashed" d="M102 12L18 45L102 78" /><path className="accent" d="M26 39v12" /></>}
      {kind === "tilt" && <><path className="dashed" d="M102 12L18 45L102 78M18 78L60 12L102 78" /><path className="accent" d="M26 39v12" /></>}
      {kind === "top" && <><path className="dashed" d="M18 78L60 12L102 78" /><path className="accent" d="M54 70h12" /></>}
      {kind === "fixed" && <path className="faint" d="M34 58L62 26M52 66L86 28" />}
      {kind === "fold" && <><path d="M39 12V78M60 12V78M81 12V78" /><path className="dashed" d="M18 12L39 45L18 78M60 12L39 45L60 78M60 12L81 45L60 78" /></>}
    </svg>
  );
}

// Plan views: filled areas are counters.
export function LayoutDiagram({ kind }: { kind: "straight" | "l" | "u" | "parallel" | "island" | "peninsula" }) {
  return (
    <svg className="diagram plan" viewBox="0 0 120 90" aria-hidden="true">
      <rect x="14" y="10" width="92" height="70" />
      {kind === "straight" && <path d="M14 10H106V28H14Z" />}
      {kind === "l" && <path d="M14 10H106V28H32V80H14Z" />}
      {kind === "u" && <path d="M14 10H106V80H88V28H32V80H14Z" />}
      {kind === "parallel" && <><path d="M14 10H106V28H14Z" /><path d="M14 62H106V80H14Z" /></>}
      {kind === "island" && <><path d="M14 10H106V28H14Z" /><path d="M38 46H82V62H38Z" /></>}
      {kind === "peninsula" && <path d="M14 10H106V28H32V52H76V68H14Z" />}
    </svg>
  );
}
