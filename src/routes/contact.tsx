import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Avengers Elite Fitness" },
      { name: "description", content: "Talk to a coach. Book your trial session today." },
    ],
  }),
  component: ContactPage,
});

const MAPS_URL = "https://maps.app.goo.gl/LJTbEYicsnp5vVMV8?g_st=aw";
const PHONE_TEL = "tel:+919940711214";
const EMAIL_MAILTO = "mailto:avengerselitefitness@gmail.com";
const WHATSAPP_BASE = "https://wa.me/919940711214";

function isValidEmail(value: string): boolean {
  const s = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

/** Indian mobile: 10 digits (6–9 start) or +91 / 91 prefix. */
function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return true;
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) return true;
  return false;
}

function buildWhatsAppBody(name: string, email: string, phone: string, message: string): string {
  return [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Message: ${message.trim()}`,
  ].join("\n");
}

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const formValid = useMemo(() => {
    return (
      name.trim().length > 0 &&
      isValidEmail(email) &&
      isValidPhone(phone) &&
      message.trim().length > 0
    );
  }, [name, email, phone, message]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formValid) return;
    const text = buildWhatsAppBody(name, email, phone, message);
    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="max-w-7xl mx-auto px-6 pt-24 pb-24 grid md:grid-cols-2 gap-16">
      <div>
        <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-4">Get In Touch</p>
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Speak To A Coach.</h1>
        <p className="text-muted-foreground mb-10">Drop a line and we'll book your free trial within 24 hours.</p>
        <div className="space-y-5">
          <Item icon={MapPin} title="Visit">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-primary hover:underline underline-offset-4"
            >
             586/2 Periyar Nagar Sattur, TN 626203
            </a>
          </Item>
          <Item icon={Phone} title="Call">
            <a href={PHONE_TEL} className="text-foreground transition-colors hover:text-primary hover:underline underline-offset-4">
              +91 9940711214
            </a>
          </Item>
          <Item icon={Mail} title="Email">
            <a href={EMAIL_MAILTO} className="text-foreground transition-colors hover:text-primary hover:underline underline-offset-4 break-all">
              avengerselitefitness@gmail.com
            </a>
          </Item>
          <Item icon={Clock} title="Hours" body="Mon–Sun · 5:30 AM – 11 PM" />
        </div>
      </div>
      <form
        onSubmit={handleSubmit}
        className="border border-border bg-card p-8 space-y-5"
        noValidate
      >
        <div>
          <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full bg-background border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full bg-background border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full bg-background border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full bg-background border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors resize-y min-h-[120px]"
          />
        </div>
        <button
          type="submit"
          disabled={!formValid}
          className="w-full px-6 py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-wider transition-all duration-300 enabled:hover:opacity-90 enabled:hover:shadow-[0_0_28px_oklch(0.62_0.22_25_/0.35)] enabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

function Item({
  icon: Icon,
  title,
  body,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="text-foreground mt-1">{children ?? body}</div>
      </div>
    </div>
  );
}
