import { createFileRoute } from "@tanstack/react-router";
import communityImg from "@/assets/community.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Forge Athletics" },
      { name: "description", content: "The story, mission and values behind Forge Athletics — built for serious athletes." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16">
        <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Our Story</p>
        <h1 className="text-5xl md:text-7xl font-bold max-w-4xl">Built In Iron. Sharpened By Discipline.</h1>
      </section>
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 pb-24">
        <img src={communityImg} alt="Forge community" width={1280} height={960} loading="lazy" className="w-full h-full object-cover" />
        <div className="space-y-6 text-muted-foreground">
          <p>Step into greatness at our gym where ordinary effort turns into extraordinary results. This isn’t just a place to lift weights; it’s where confidence is built, energy is renewed, and discipline becomes a lifestyle.</p>
          <p>Every workout here is a step closer to the strongest version of yourself, guided by expert trainers and fueled by a motivating community. </p>
          <p> Whether you’re chasing fitness goals, sculpting your body, or simply seeking a healthier life, our gym is the ultimate destination. Don’t just dream of change — make it happen</p>
          <p>Join us today and transform your strength, your health, and your future.</p>
        </div>
      </section>
      <section className="bg-card border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Code</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { t: "Discipline", b: "Show up. Especially when you don't feel like it." },
              { t: "Honesty", b: "Track your numbers. The bar doesn't lie." },
              { t: "Community", b: "Lift each other up. Literally and figuratively." },
            ].map((v) => (
              <div key={v.t} className="border border-border p-8">
                <h3 className="text-2xl font-bold text-primary mb-3">{v.t}</h3>
                <p className="text-muted-foreground">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}