import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./lesson02.css";
import "./lesson03.css";
import "./lesson04.css";
import "./lesson05.css";
import "./lesson07.css";
import "./lesson08.css";
import "./lesson10.css";
import "./lesson10-circles.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: {
    default: "MathLab — Mathematics, understood.",
    template: "%s · MathLab",
  },
  description:
    "Go beyond memorizing formulas. Explore mathematical ideas, experiment with them, and understand why everything works.",
  applicationName: "MathLab",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0e14" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('mathlab:theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}else{document.documentElement.dataset.theme='light';}}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
