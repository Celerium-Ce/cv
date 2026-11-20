import { Source_Serif_4, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ThemeToggle from "./ThemeToggle";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Mohammad Umar",
  description:
    "Mohammad Umar, final-year Computer Science undergraduate at IIIT-Delhi working on algorithms, complexity and quantum computing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${serif.variable} ${sans.variable}`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var t = localStorage.getItem("theme");
                if (t === "light" || t === "dark") {
                  document.documentElement.setAttribute("data-theme", t);
                }
              } catch (e) {}
            })();
          `}
        </Script>
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
