import "./globals.css";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Deep Claude — The Claude Workflow Playbook",
  description:
    "Learn how to use Claude properly. Projects, Cowork, prompting patterns, and real workflows that save hours every week. A practical guide for professionals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
        
        {/* ✅ Google Ads Tracking */}
        <head>
          <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18052619436"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'AW-18052619436');
              `,
            }}
          />
        </head>

        <body>
          <div className="site-shell">
            <Nav />
            {children}
            <Footer />
          </div>
          <SpeedInsights />
        </body>
      </html>
    </ClerkProvider>
  );
}