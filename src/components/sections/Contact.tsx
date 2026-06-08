import { GlassPanel } from "@/components/hud/GlassPanel";
import { GlitchText } from "@/components/hud/GlitchText";
import { CONTACT } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-3xl px-6 py-32">
      <GlitchText as="h2" text="ESTABLISH LINK" className="font-display text-3xl font-bold tracking-[3px] text-[var(--color-ink)] sm:text-4xl" />
      <GlassPanel className="mt-8 p-8 text-center">
        <a href={CONTACT.bookingUrl} className="inline-block font-mono text-sm tracking-[2px] px-8 py-4 font-bold text-[var(--color-bg)] bg-[var(--color-red)]" style={{ boxShadow: "0 0 18px rgba(124,92,255,.6)" }}>BOOK A CALL</a>
        <div className="mt-6 flex flex-wrap justify-center gap-6 font-mono text-xs text-[var(--color-ink)]/70">
          <a href={CONTACT.whatsapp} className="hover:text-[var(--color-amber)]">WHATSAPP</a>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-[var(--color-amber)]">{CONTACT.email}</a>
        </div>
      </GlassPanel>
    </section>
  );
}
