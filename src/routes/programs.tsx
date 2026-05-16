import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs — Forge Athletics" },
      { name: "description", content: "Strength, hypertrophy, conditioning and personal training programs at Forge Athletics." },
    ],
  }),
  component: ProgramsPage,
});

const programs = [
  {
    category: "BEGINNER",
    title: "BASIC MEMBERSHIP",
    description: "Full access gym membership with trainer guidance and fitness assessment.",
    pricing: [
      { label: "Annual (12 Months)", value: "Rs. 9999" },
      { label: "Half yearly (6 Months)", value: "Rs. 6999" },
      { label: "Quarterly (3 Months)", value: "Rs. 4999" },
      { label: "Monthly (30 Days)", value: "Rs. 1999" },
    ],
    features: ["Full Access to Gym", "One time Fitness Assessment and Report", "Basic Trainer Guidance"],
  },
  {
    category: "PREMIUM",
    title: "PREMIUM MEMBERSHIP",
    description: "Advanced membership with workout support, diet chart, follow-up and group classes.",
    pricing: [
      { label: "Annual (12 Months)", value: "Rs. 11999" },
      { label: "Half yearly (6 Months)", value: "Rs. 9999" },
      { label: "Quarterly (3 Months)", value: "Rs. 5999" },
      { label: "Monthly (30 Days)", value: "Rs. 2499" },
    ],
    features: [
      "Full Access to Gym",
      "2 months once Fitness Assessment and Fitness Report",
      "Stability and Mobility Workout Chart",
      "Diet Chart",
      "Trainer Guidance for Workout Chart",
      "Freezing Option for 1 month",
      "Personalised Follow Up by Trainers",
      "Access to Group Classes",
    ],
  },
  {
    category: "PERSONAL TRAINING",
    title: "PT SESSIONS",
    description: "One-on-one personal training sessions with flexible packages.",
    pricing: [
      { label: "Half yearly (6 Months)", value: "Rs. 23999" },
      { label: "Quarterly (3 Months)", value: "Rs. 13999" },
      { label: "Monthly (30 Days)", value: "Rs. 4999" },
    ],
    features: [
      "Certified Personal Trainer",
      "Customized Workout Support",
      "Strength & Fat Loss Guidance",
      "Flexible Session Packages",
    ],
  },
  {
    category: "TRANSFORMATION",
    title: "90 DAYS TRANSFORMATION PACKAGE",
    description: "Muscle Building and Weight Loss Transformation",
    pricing: [{ label: "Package", value: "Rs. 24999/-" }],
    features: [
      "Personalized Transformation Plan",
      "Fat Loss & Muscle Building Support",
      "Trainer Guidance",
      "Customized Workout Plan",
      "Diet Support",
      "Progress Tracking",
      "Weekly Follow-up",
      "Access to Gym Facilities",
    ],
  },
];

function ProgramsPage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-12 text-center">
        <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Train With Intent</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Pick Your Path.</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Every program is coached, periodized, and tracked. No filler. No fluff.</p>
      </section>
      <section className="max-w-7xl mx-auto px-6 pb-24 grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {programs.map((p) => (
          <article key={p.title} className="border border-border p-8 bg-card hover:border-primary transition-colors flex flex-col">
            <header>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{p.category}</div>
              <h2 className="text-2xl font-bold mb-3">{p.title}</h2>
              <p className="text-muted-foreground mb-6">{p.description}</p>
            </header>

            <section aria-label="Pricing details" className="mb-6">
              <dl className="space-y-2">
                {p.pricing.map((line) => (
                  <div key={line.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                    <dt className="text-muted-foreground">{line.label}</dt>
                    <dd className="font-[Oswald] font-semibold text-primary whitespace-nowrap">{line.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-label="Plan features" className="flex-1">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden="true">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex items-center justify-end pt-6">
              <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider hover:text-primary">
                ENROLL <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}