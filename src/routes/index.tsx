import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.png.asset.json";
import brandAsset from "@/assets/brand.jpg.asset.json";
const logo = brandAsset.url;
const host = logoAsset.url;
import { HEADLINE, HOST_NAME, LEARN_ITEMS, WHATSAPP_URL } from "@/config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Soloneur AI Webinar — 5 Income Streams Using AI in 2026" },
      { name: "description", content: HEADLINE + ". Get the webinar details on WhatsApp." },
      { property: "og:title", content: "Soloneur AI Webinar — 5 Income Streams Using AI in 2026" },
      { property: "og:description", content: HEADLINE },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="glow-bg flex min-h-dvh items-center justify-center px-4 py-5">
      <div className="fade-in w-full max-w-[440px] rounded-3xl border border-border bg-card px-6 py-6 text-center shadow-2xl short:py-4">
        <img src={logo} alt="Soloneur logo" width={40} height={40} className="mx-auto h-9 w-9 object-contain rounded-md" />
        <img
          src={host}
          alt={`Portrait of ${HOST_NAME}, webinar host`}
          width={96}
          height={96}
          className="mx-auto mt-4 h-24 w-24 rounded-full object-cover ring-2 ring-primary ring-offset-4 ring-offset-card shadow-[0_0_32px_var(--primary)] short:h-20 short:w-20"
        />
        <p className="mt-3 text-lg font-bold text-foreground">{HOST_NAME}</p>
        <p className="text-[11px] font-semibold tracking-[0.3em] text-muted-foreground">SOLONEUR</p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold tracking-wider text-accent-foreground">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> LIVE AI WEBINAR
        </span>
        <h1 className="mt-4 text-[1.65rem] font-extrabold leading-tight text-foreground short:text-2xl">{HEADLINE}</h1>
        <h2 className="mt-4 text-sm font-semibold text-muted-foreground">Here's What You'll Learn</h2>
        <ul className="mx-auto mt-3 max-w-xs space-y-2 text-left">
          {LEARN_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[15px] text-foreground">
              <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-primary" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" clipRule="evenodd" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted-foreground">Interested? Connect with me on WhatsApp to get webinar details.</p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-whatsapp text-base font-bold text-whatsapp-foreground transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 01-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.44 9.44 0 01-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.47 9.47 0 019.47 9.48c0 5.22-4.25 9.47-9.47 9.47zm8.06-17.53A11.33 11.33 0 0012.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.69L.55 23.62l6.05-1.59a11.37 11.37 0 005.43 1.38h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
          </svg>
          Get Details on WhatsApp
        </a>
        <p className="mt-2.5 text-xs text-muted-foreground">One Click · Direct WhatsApp Access</p>
        <footer className="mt-5 flex items-center justify-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <img src={logo} alt="" width={16} height={16} className="h-4 w-4 object-contain rounded-md" />
          Powered by Soloneur
        </footer>
      </div>
    </main>
  );
}
