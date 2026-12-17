import { ProfileLinks } from "@/components/hero/profile-links";

export function Hero() {
  return (
    <section id="hero" aria-label="Profile" className="scroll-mt-32">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <img
          src="/profile.webp"
          alt=""
          fetchPriority="high"
          className="size-32 shrink-0 rounded-full bg-card object-cover"
        />
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Aloha, I'm Dhaniel!
          </h1>
          <p className="text-balance text-muted-foreground">
            Full-stack software engineer based in Hawaiʻi with a passion for
            building impactful applications and tools utilizing modern
            technologies across AI, Cloud, and Web3.
          </p>
        </div>
      </div>
      <ProfileLinks />
    </section>
  );
}
