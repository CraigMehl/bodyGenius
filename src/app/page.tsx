import Image from "next/image";

const NAV = [
  { label: "Classes", href: "#classes" },
  { label: "Studio", href: "#studio" },
  { label: "Instructors", href: "#team" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const BOOKING_URL = "https://calendly.com/your-studio"; // TODO

export default function HomePage() {
  return (
    <>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/BodyGeniusLogo.png" // TODO: add your logo
              alt="The Body Genius"
              width={200 }
              height={200}
              className="rounded-full"
            />
            <span className="font-semibold tracking-tight">The Body Genius</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-slate-700 hover:text-slate-900">
                {n.label}
              </a>
            ))}
            <a
              href={BOOKING_URL}
              className="inline-flex items-center rounded-full border border-slate-900 px-4 py-2 text-sm font-medium hover:bg-slate-900 hover:text-white transition"
            >
              Book a Class
            </a>
          </nav>
          <a href={BOOKING_URL} className="md:hidden text-sm font-medium underline">
            Book
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white" />
          <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
                Precision in Motion. <span className="text-blue-600">Calm in Strength.</span>
              </h1>
              <p className="mt-5 text-slate-600 leading-relaxed">
                Pilates, Yoga, and Karate under one roof — taught by seasoned professionals.
                Small classes. Individual attention. Real results.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={BOOKING_URL}
                  className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700"
                >
                  Book Your First Session
                </a>
                <a
                  href="#classes"
                  className="inline-flex items-center rounded-full border px-6 py-3 font-medium text-slate-700 hover:bg-slate-50"
                >
                  View Classes
                </a>
              </div>
              <div className="mt-6 text-xs text-slate-500">
                Reformer Pilates • Vinyasa & Yin Yoga • Karate (Adults & Kids) • Private Rehab
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative aspect-[4/3] md:aspect-[5/4]">
              <Image
                src="/hero.png" // TODO: replace
                alt="Studio training"
                fill
                className="object-cover rounded-2xl shadow-sm"
                priority
              />
            </div>
          </div>
        </section>

        {/* VALUE STRIP */}
        <section aria-label="Highlights" className="border-y bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { k: "Qualified", v: "15+ years’ experience" },
              { k: "Personal", v: "Max 8 per class" },
              { k: "Equipment", v: "Reformer • Tower • Chair" },
              { k: "Results", v: "Mobility • Core • Focus" },
            ].map((i) => (
              <div key={i.k} className="text-center">
                <div className="text-sm font-semibold">{i.k}</div>
                <div className="text-slate-600 text-sm">{i.v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CLASSES */}
        <section id="classes" className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Classes & Programs</h2>
            <a href={BOOKING_URL} className="hidden md:inline text-sm underline">
              See schedule →
            </a>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Reformer Pilates",
                desc:
                  "Build deep core strength and alignment using professional equipment. Beginner to advanced.",
                img: "/reformer.png",
              },
              {
                title: "Yoga Flow",
                desc: "Vinyasa for energy, Yin for recovery. Breath, mobility, and calm focus.",
                img: "/class-yoga.png",
              },
              {
                title: "Karate",
                desc: "Traditional Shotokan for adults & kids. Discipline, confidence, and power.",
                img: "/class-karate.png",
              },
            ].map((c) => (
              <article key={c.title} className="rounded-2xl border overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={c.img} alt={c.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
                  <a href={BOOKING_URL} className="mt-4 inline-block text-sm font-medium underline">
                    Book now
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STUDIO / EQUIPMENT */}
        <section id="studio" className="mx-auto max-w-7xl px-4 pb-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">The Studio</h2>
              <p className="mt-4 text-slate-600">
                A calm, spotless space with professional Pilates apparatus and a dedicated zone for Yoga and Karate.
                We intentionally keep classes small so equipment is easy to access and every rep is supervised.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
                {[
                  "Balanced Body Reformer",
                  "Tower / Cadillac",
                  "Wunda Chair",
                  "Props & Barrels",
                  "Mats & Blocks",
                  "Changing area & water",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] md:aspect-[5/4]">
              <Image src="/pilatesstu.png" alt="Studio & equipment" fill className="object-cover rounded-2xl" />
            </div>
          </div>
        </section>

        {/* INSTRUCTORS */}
        <section id="team" className="mx-auto max-w-7xl px-4 pb-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Your Instructors</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Gala Jean Howes",
                role: "Senior Pilates & Yoga Instructor",
                bio: "Comprehensive Pilates certified, yoga teacher, rehab-focused with 10+ years’ experience.",
                img: "/YogaAlien.png",
              },
              {
                name: "Brad Howes",
                role: "Karate Sensei & Functional Trainer",
                bio: "Shotokan Karate black belt and movement coach. Focused on discipline, power, and form.",
                img: "/KarateAlien.png",
              },
            ].map((p) => (
              <div key={p.name} className="rounded-2xl border overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={p.img} alt={p.name} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-slate-500">{p.role}</div>
                  <p className="mt-2 text-sm text-slate-600">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="rounded-2xl border p-6 md:p-10 bg-slate-50">
            <h2 className="text-2xl font-semibold tracking-tight">Client Stories</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              {[
                "My back pain disappeared within weeks. Small classes make all the difference.",
                "I feel stronger and calmer — the perfect balance of challenge and care.",
                "Our child’s confidence shot up through Karate. Positive, disciplined environment.",
              ].map((t, i) => (
                <blockquote key={i} className="text-sm text-slate-700">
                  “{t}”
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-7xl px-4 pb-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">FAQs</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {[
              {
                q: "Do I need experience?",
                a: "No. We teach from first-timers to advanced athletes and adapt every session.",
              },
              {
                q: "What should I bring?",
                a: "Comfortable clothes and water. We provide mats and all equipment.",
              },
              {
                q: "Do you offer private rehab?",
                a: "Yes, one-to-one sessions tailored to injury history and goals.",
              },
              {
                q: "Is there parking?",
                a: "Yes, safe on-site/nearby parking. See your booking confirmation for details.",
              },
            ].map((f) => (
              <div key={f.q} className="rounded-xl border p-5">
                <div className="font-medium">{f.q}</div>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-7xl px-4 pb-24">
          <div className="rounded-2xl border p-6 md:p-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Visit / Contact</h2>
                <p className="mt-3 text-slate-600">
                  Address: <span className="font-medium">123 Your Street, Suburb, City</span>
                  <br />
                  Phone: <a className="underline" href="tel:+27000000000">+27 00 000 0000</a>
                  <br />
                  Email: <a className="underline" href="mailto:info@your-studio.com">info@your-studio.com</a>
                </p>
                <div className="mt-5 flex gap-3">
                  <a href={BOOKING_URL} className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700">
                    Book a Class
                  </a>
                  <a href="https://instagram.com/yourstudio" className="inline-flex items-center rounded-full border px-6 py-3 font-medium hover:bg-slate-50">
                    Instagram
                  </a>
                </div>
              </div>
              <div className="relative h-64 md:h-72 rounded-xl overflow-hidden">
                {/* Simple map placeholder (swap for real embed) */}
                <iframe
                  title="Map"
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d0!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sZA!4v0000000000"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} Your Studio Name</div>
          <div className="flex gap-4">
            <a href="#faq" className="hover:text-slate-700">FAQs</a>
            <a href="/privacy" className="hover:text-slate-700">Privacy</a>
          </div>
        </div>
      </footer>

      {/* LocalBusiness Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SportsActivityLocation",
            name: "Your Studio Name",
            address: {
              "@type": "PostalAddress",
              streetAddress: "123 Your Street",
              addressLocality: "City",
              addressRegion: "Province",
              postalCode: "0000",
              addressCountry: "ZA",
            },
            telephone: "+27000000000",
            sameAs: ["https://instagram.com/yourstudio"],
            url: "https://www.your-studio-domain.com",
            openingHours: ["Mo-Fr 06:00-20:00", "Sa 07:00-13:00"],
            makesOffer: [
              { "@type": "Offer", name: "Reformer Pilates Class" },
              { "@type": "Offer", name: "Yoga Flow Class" },
              { "@type": "Offer", name: "Karate (Adults & Kids)" },
              { "@type": "Offer", name: "Private Rehab Session" },
            ],
          }),
        }}
      />
    </>
  );
}
