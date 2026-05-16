import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, Users, Flame, Trophy } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";
import communityImg from "@/assets/gym.png";
import leftCardImg from "@/assets/gym.png";
import rightCardImg from "@/assets/master.jpeg";
import coachMareesImg from "@/assets/marees.PNG";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forge Athletics — Strength & Conditioning Gym in Madurai" },
      { name: "description", content: "Premium strength and conditioning gym. Elite equipment, expert coaches, no-ego training community." },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "139+", label: "Transformations" },
  { value: "33%", label: "Avg Fat Loss" },
  { value: "9", label: "Expert Coaches" },
  { value: "5:30 AM", label: "Early Access" },
];

const testimonials = [
  { quote: "Friendly, motivating, and professional coaches. Highly recommended.", name: "Yogesh" },
  { quote: "Professional, patient, and effective training every session.", name: "Vishwa" },
  { quote: "Supportive and motivating trainers. High-energy environment.", name: "Solai" },
  { quote: "Energetic ambiance with professional, supportive trainers.", name: "Ragavan" },
];

function Index() {
  return (
    <>
      {/* HERO — premium split layout + coach poster */}
      <section className="relative min-h-[calc(100svh-4rem)] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Athlete deadlifting in the Forge gym"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full scale-105 object-cover brightness-[0.32] contrast-[1.08] saturate-[1.05]"
          fetchPriority="high"
        />
        <div className="pointer-events-none absolute inset-0 scale-110 opacity-45">
          <img src={heroImg} alt="" width={1920} height={1280} className="h-full w-full object-cover blur-2xl" aria-hidden />
        </div>
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/88 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_85%_18%,oklch(0.62_0.22_25_/0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_15%_85%,oklch(0.62_0.22_25_/0.12),transparent_50%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-screen bg-[radial-gradient(ellipse_90%_55%_at_25%_55%,oklch(0.95_0.01_60_/0.35),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-overlay bg-[radial-gradient(ellipse_70%_40%_at_75%_75%,oklch(0.9_0.01_60_/0.4),transparent_55%)]" />
        <div className="absolute inset-0 bg-background/25 backdrop-blur-[2px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 md:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            <div className="text-left lg:col-span-7">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-primary md:text-sm">
                STRENGTH • CONDITIONING • DISCIPLINE
              </p>
              <h1 className="mb-8 font-[Oswald] text-[clamp(2.5rem,6vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-tight text-foreground">
                FORGE THE
                <br />
                <span className="text-primary drop-shadow-[0_0_28px_oklch(0.62_0.22_25_/0.45)]">HARDEST VERSION</span>
                <br />
                OF YOURSELF.
              </h1>
              <p className="mb-10 max-w-xl text-left text-base leading-relaxed text-muted-foreground md:text-lg">
                We are not a gym. We are a brotherhood of athletes built on iron, sweat, and zero shortcuts. Train where excellence is the standard.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-primary/40 bg-primary px-8 py-4 font-[Oswald] text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-[0_0_28px_oklch(0.62_0.22_25_/0.35)] transition-all duration-300 hover:border-primary hover:shadow-[0_0_48px_oklch(0.62_0.22_25_/0.55)] hover:brightness-110"
                >
                  CLAIM YOUR TRIAL <ArrowRight size={18} />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 border border-white/15 bg-black/35 px-8 py-4 font-[Oswald] text-sm font-bold uppercase tracking-[0.2em] text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-black/50 hover:shadow-[0_0_32px_oklch(0.62_0.22_25_/0.22)]"
                >
                  OUR PROGRAMS
                </Link>
              </div>
            </div>

            <div className="flex w-full flex-col items-center text-left lg:col-span-5 lg:items-end">
              <figure className="relative w-full max-w-[22rem] sm:max-w-md lg:max-w-[min(100%,26rem)]">
                <div
                  className="relative overflow-hidden rounded-sm border border-white/10 bg-black/50 p-1.5 shadow-[0_0_0_1px_oklch(0.62_0.22_25_/0.15),0_24px_80px_-12px_rgba(0,0,0,0.85),0_0_60px_-10px_oklch(0.62_0.22_25_/0.25)]"
                  style={{
                    background:
                      "linear-gradient(145deg, oklch(0.22 0.02 30) 0%, oklch(0.08 0.01 30) 45%, oklch(0.14 0.03 25) 100%)",
                  }}
                >
                  <div className="pointer-events-none absolute inset-0 z-10 rounded-[2px] bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 z-10 rounded-[2px] bg-[radial-gradient(ellipse_at_70%_0%,oklch(0.62_0.22_25_/0.2),transparent_55%)] mix-blend-soft-light" />
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px]">
                    <img
                      src={coachMareesImg}
                      alt="Head coach Mr. Marees VK"
                      width={1200}
                      height={1600}
                      className="h-full w-full object-cover object-top contrast-[1.06] saturate-[1.02] brightness-[0.95]"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
                <figcaption className="mt-5 w-full space-y-1 pl-0.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white">HEAD COACH</p>
                  <p className="font-[Oswald] text-2xl font-bold uppercase tracking-wide text-primary drop-shadow-[0_0_20px_oklch(0.62_0.22_25_/0.35)] md:text-3xl">
                    MR. MAREES VK
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="font-[Oswald] text-4xl md:text-5xl font-bold text-primary">{s.value}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TRIBE */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative w-full h-full overflow-hidden">
          <img
            src={communityImg}
            alt="The Forge community training together"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full h-full object-cover contrast-110 saturate-110 brightness-90"
            style={{ boxShadow: "var(--shadow-elegant)" }}
          />
          <div className="absolute inset-0 bg-black/35" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(120deg, rgba(0,0,0,0.55), rgba(0,0,0,0.15) 45%, rgba(255,59,48,0.12))" }}
          />
        </div>
        <div>
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Meet The Tribe</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The 1% Who Show Up.</h2>
          <p className="text-muted-foreground mb-6">
            Forge is a brotherhood and sisterhood of athletes looking to elevate their physical output. We stripped away toxic gym culture to build something fundamentally better.
          </p>
          <ul className="space-y-3 text-foreground">
            {["Dedicated community atmosphere", "Ego-free learning environment", "Mutual respect enforced"].map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="w-2 h-2 bg-primary" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ARSENAL */}
      <section className="bg-card border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Our Arsenal</p>
            <h2 className="text-4xl md:text-5xl font-bold">Built For Serious Athletes</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <FeatureCard
              img={leftCardImg}
              title="Elite Equipment. Zero Excuses."
              body="Every machine and free weight has been selected to optimize performance. We don't compromise on our tools."
              points={["State-of-the-art biomechanics", "Calibrated olympic plates"]}
            />
            <FeatureCard
              img={rightCardImg}
              title="Personalized Training That Works."
              body="Effort without direction is wasted energy. Our certified trainers employ biomechanically sound protocols tailored to you."
              points={["Custom hypertrophy protocols", "Periodized strength programming"]}
            />
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Why Forge</p>
          <h2 className="text-4xl md:text-5xl font-bold">Four Pillars. One Standard.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Dumbbell, title: "Iron Floor", body: "Premium racks, plates and platforms." },
            { icon: Users, title: "Real Coaches", body: "Certified, experienced, accountable." },
            { icon: Flame, title: "High Energy", body: "Atmosphere built to lift the room." },
            { icon: Trophy, title: "Real Results", body: "Tracked progress, every block." },
          ].map((p) => (
            <div key={p.title} className="border border-border p-8 hover:border-primary transition-colors group">
              <p.icon className="text-primary mb-6 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-card border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Member Experiences</p>
            <h2 className="text-4xl md:text-5xl font-bold">The Proof Is In The Forge.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="border border-border bg-background p-6 flex flex-col">
                <blockquote className="text-foreground flex-1">"{t.quote}"</blockquote>
                <figcaption className="mt-6 text-xs tracking-widest text-primary">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Your Last Excuse Ends Here.</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          Ready to break your limits? Speak to a coach directly today and plot your evolution.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-10 py-5 bg-primary text-primary-foreground font-semibold uppercase tracking-wider hover:opacity-90 transition"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          Join The Forge <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}

function FeatureCard({
  img, title, body, points,
}: { img: string; title: string; body: string; points: string[] }) {
  return (
    <article className="bg-background border border-border overflow-hidden group">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={img}
          alt={title}
          width={1280}
          height={960}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <p className="text-muted-foreground mb-4">{body}</p>
        <ul className="space-y-2">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-sm">
              <span className="w-1.5 h-1.5 bg-primary" />{p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
