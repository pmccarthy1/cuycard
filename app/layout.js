import "../style.css";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://cuycard.com"),
  title: "Cuycard | Wheek & Friends",
  description: "Meet the squeak squad! Answer guinea pig trivia, collect adorable cards, and discover their sounds and moves.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Cuycard",
    title: "Cuycard | Little friends. Big squeaks.",
    description: "Answer guinea pig trivia, collect adorable cards, and discover their sounds and moves.",
    url: "/",
    images: [{ url: "/assets/social-card.png", width: 1200, height: 630, alt: "A guinea pig card beside the words Little friends. Big squeaks." }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Cuycard | Little friends. Big squeaks.",
    description: "Answer guinea pig trivia, collect adorable cards, and discover their sounds and moves.",
    images: ["/assets/social-card.png"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#fbf8ef" />
        <Script id="analytics-init" strategy="beforeInteractive">
          {"window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };"}
        </Script>
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </head>
      <body>{children}</body>
    </html>
  );
}
