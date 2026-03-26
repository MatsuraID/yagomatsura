import { socials } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-[clamp(1.5rem,5vw,5rem)]">
      <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary">
          © 2025 Yago Matsura
        </p>
        <div className="flex items-center gap-6">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary hover:text-text-secondary transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary hover:text-text-secondary transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
