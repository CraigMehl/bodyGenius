export const metadata = {
  metadataBase: new URL("https://www.your-studio-domain.com"),
  title: "Your Studio Name — Pilates • Yoga • Karate",
  description:
    "A precision-led studio offering Pilates, Yoga, and Karate by highly qualified instructors. Book a class or private session.",
  openGraph: {
    title: "Your Studio Name — Pilates • Yoga • Karate",
    description:
      "Professional, calming, and effective training. Reformer Pilates, Vinyasa Yoga, and Karate for all levels.",
    url: "https://www.your-studio-domain.com",
    siteName: "Your Studio Name",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    locale: "en_ZA",
    type: "website",
  },
};

import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased text-slate-800 bg-white">
        {children}
      </body>
    </html>
  );
}
