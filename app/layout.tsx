import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  display: "swap",
});

const IMPACT_SCRIPT =
  "(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('https://utt.impactcdn.com/P-A8466551-9897-4451-b646-7c6f9f32ad751.js','script','impactStat',document,window);impactStat('transformLinks');impactStat('trackImpression');";

export const metadata: Metadata = {
  title: "Top of Mind Labs — Four Playbooks to Make Portfolio Companies AI-First",
  description: "Four playbooks, run by AI researchers and engineers embedded in your portfolio company's team: AI-native software development, self-improving agent harnesses, computer-use agents, and AI-ready data infrastructure.",
  keywords: ["AI engineers", "AI researchers", "embedded AI team", "AI consulting", "machine learning", "enterprise AI", "data engineering", "LLM solutions", "AI implementation"],
  authors: [{ name: "Top of Mind Labs" }],
  openGraph: {
    title: "Top of Mind Labs — Four Playbooks to Make Portfolio Companies AI-First",
    description: "AI-native software development, self-improving agent harnesses, computer-use agents, and AI-ready data infrastructure, delivered by engineers embedded in your team.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Impact.com site verification. Impact requires the `value` attribute, not `content`. */}
        <meta name="impact-site-verification" {...{ value: "b1b81524-09f6-4723-8e64-0a94200df9b2" }} />
        {/* Impact.com tracking script (also used for site verification). */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: IMPACT_SCRIPT,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Script
          src="https://visitor-id.prd.coffee.work/pixel?id=e3bc0916-241c-45a9-bb21-4e712ee17aec"
          strategy="afterInteractive"
          async
        />
      </body>
    </html>
  );
}
