import { useState } from "react";
import {
  Download,
  Users,
  MessageSquare,
  Star,
  CheckCircle,
  BookOpen,
  Code2,
  Camera,
  Briefcase,
  Bike,
  ChevronRight,
  Smartphone,
  Shield,
  Zap,
} from "lucide-react";

const NAV_LINKS = ["Browse Services", "How It Works", "Categories", "About"];

const CATEGORIES = [
  { icon: BookOpen, label: "Academics", color: "#6366F1" },
  { icon: Code2, label: "Tech & Creative", color: "#00897B" },
  { icon: Camera, label: "Media", color: "#F59E0B" },
  { icon: Briefcase, label: "Business & Career", color: "#3B82F6" },
  { icon: Bike, label: "Campus & Lifestyle", color: "#EF4444" },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Verified Community",
    desc: "Every user is a verified Pentecost University student. No strangers, no guesswork.",
  },
  {
    icon: MessageSquare,
    title: "In-App Chat",
    desc: "Connect directly with providers through context-aware chat pre-loaded with the service details.",
  },
  {
    icon: Zap,
    title: "Engagement Tracking",
    desc: "From request to delivery, every step is tracked. Disputes become a thing of the past.",
  },
  {
    icon: Star,
    title: "Ratings & Reviews",
    desc: "Build your reputation on campus. Providers earn ratings, seekers gain trust.",
  },
];

const SERVICE_EXAMPLES = [
  "Tutoring & Study Groups",
  "Website Development",
  "Graphic Design",
  "CV & Cover Letters",
  "Photography",
  "Campus Deliveries",
  "Equipment Rentals",
  "Proofreading",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "var(--font-family-body, 'DM Sans', sans-serif)" }}
    >
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-bold text-foreground text-base"
              style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
            >
              PUConnect
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <button className="hidden md:block text-sm font-medium border border-border rounded-lg px-4 py-1.5 hover:bg-muted transition-colors">
            Sign In
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1 rounded text-muted-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current" />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a key={link} href="#" className="text-sm text-foreground">
                {link}
              </a>
            ))}
            <button className="text-sm font-medium border border-border rounded-lg px-4 py-2 w-full text-center hover:bg-muted transition-colors">
              Sign In
            </button>
          </div>
        )}
      </header>

      {/* HERO */}
      <main className="max-w-5xl mx-auto px-5">
        <section className="pt-10 pb-12 md:pt-16 md:pb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-6">
            <Smartphone className="w-3.5 h-3.5" />
            Android App
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left: copy + CTA */}
            <div>
              <h1
                className="text-4xl md:text-5xl font-extrabold leading-tight text-foreground mb-4"
                style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
              >
                Download the{" "}
                <span className="text-primary">PUConnect</span> app
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
                The campus marketplace built for Pentecost University students.
                Find tutors, hire designers, get your CV written — or earn by
                offering your own skills.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Download Android APK
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-medium text-sm px-6 py-3 rounded-xl hover:bg-muted transition-colors"
                >
                  Create Account
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>

              <p className="text-xs text-muted-foreground">
                Requires Android 8.0 or higher · Free to download
              </p>
            </div>

            {/* Right: app preview card */}
            <div className="flex justify-center md:justify-end">
              <div className="w-full max-w-xs bg-foreground rounded-3xl p-1.5 shadow-2xl">
                <div className="bg-[#1a2436] rounded-[20px] overflow-hidden">
                  {/* Phone status bar */}
                  <div className="px-5 pt-3 pb-2 flex justify-between items-center">
                    <span className="text-white/60 text-[10px]">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-white/40 rounded-sm" />
                      <div className="w-1.5 h-2 bg-white/40 rounded-sm" />
                    </div>
                  </div>

                  {/* App header */}
                  <div className="px-4 py-3 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
                        <Users className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-white text-sm font-semibold">PUConnect</span>
                    </div>
                    <div className="text-primary text-xs font-medium">Browse</div>
                  </div>

                  {/* Service cards preview */}
                  <div className="px-4 py-3 space-y-2">
                    <p className="text-white/50 text-[10px] uppercase tracking-widest mb-2">
                      Featured Services
                    </p>
                    {[
                      { name: "Website Design", cat: "Tech & Creative", price: "GH₵120" },
                      { name: "CV Writing", cat: "Business & Career", price: "GH₵60" },
                      { name: "Maths Tutoring", cat: "Academics", price: "GH₵40/hr" },
                    ].map((s) => (
                      <div
                        key={s.name}
                        className="bg-white/5 rounded-xl p-3 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-white text-xs font-semibold">{s.name}</p>
                          <p className="text-white/40 text-[10px]">{s.cat}</p>
                        </div>
                        <span className="text-primary text-xs font-bold">{s.price}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom nav */}
                  <div className="px-4 py-3 border-t border-white/10 flex justify-around">
                    {["Home", "Search", "Chat", "Profile"].map((t) => (
                      <div key={t} className="flex flex-col items-center gap-0.5">
                        <div className="w-4 h-4 rounded bg-white/20" />
                        <span className="text-white/30 text-[8px]">{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO INSTALL */}
        <section className="py-10 border-t border-border">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
              Install Guide
            </p>
            <h2
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
            >
              Android download path
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { step: "1", title: "Download the APK", desc: "Tap the button above to download the PUConnect APK to your Android device." },
              { step: "2", title: "Enable Unknown Sources", desc: "Go to Settings → Security, then enable \"Install from Unknown Sources\" for your browser." },
              { step: "3", title: "Install & Sign Up", desc: "Open the downloaded file, tap Install, then create your account with your PU student email." },
            ].map((s) => (
              <div
                key={s.step}
                className="bg-muted rounded-2xl p-5 flex gap-4 items-start"
              >
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {s.step}
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground mb-1">{s.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download Android APK
          </a>
        </section>

        {/* CATEGORIES */}
        <section className="py-10 border-t border-border">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Service Categories
          </p>
          <h2
            className="text-2xl font-bold text-foreground mb-6"
            style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
          >
            Everything campus needs
          </h2>

          <div className="flex flex-wrap gap-3 mb-6">
            {CATEGORIES.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-muted rounded-xl px-4 py-2.5 hover:bg-accent transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4" style={{ color }} />
                <span className="text-sm font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICE_EXAMPLES.map((ex) => (
              <span
                key={ex}
                className="text-xs text-muted-foreground bg-muted rounded-lg px-3 py-1.5"
              >
                {ex}
              </span>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-10 border-t border-border">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Why PUConnect
          </p>
          <h2
            className="text-2xl font-bold text-foreground mb-8"
            style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
          >
            More than a notice board
          </h2>

          <div className="grid sm:grid-cols-2 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p
                    className="font-semibold text-foreground mb-1"
                    style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
                  >
                    {title}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="py-10 border-t border-border">
          <div className="bg-secondary rounded-2xl px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground text-sm">Secure student access</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Sign in with your Pentecost University credentials. Only PU students can join.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground text-sm">All skills included</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Post services, find help, chat, track work, and rate providers — all in one place.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border mt-4 py-8">
        <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Users className="w-3 h-3 text-white" />
            </div>
            <span
              className="font-bold text-sm text-foreground"
              style={{ fontFamily: "var(--font-family-sans, 'Plus Jakarta Sans', sans-serif)" }}
            >
              PUConnect
            </span>
          </div>
          <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
            PUConnect is exclusively for Pentecost University students. Android only.
            By downloading you agree to our{" "}
            <a href="#" className="text-primary underline-offset-2 hover:underline">
              Terms of Use
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary underline-offset-2 hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
