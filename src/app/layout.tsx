"use client";

import { SessionProvider } from "next-auth/react";
import "./globals.css";

// Using system fonts as fallback
const systemFonts = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  'sans-serif',
  '"Apple Color Emoji"',
  '"Segoe UI Emoji"',
  '"Segoe UI Symbol"',
].join(',');

const monoFonts = [
  'ui-monospace',
  'SFMono-Regular',
  'Menlo',
  'Monaco',
  'Consolas',
  '"Liberation Mono"',
  '"Courier New"',
  'monospace'
].join(',');

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <style jsx global>{`
          :root {
            --font-sans: ${systemFonts};
            --font-mono: ${monoFonts};
          }
          
          body {
            font-family: var(--font-sans);
          }
          
          code, pre, kbd, samp {
            font-family: var(--font-mono);
          }
        `}</style>
      </head>
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
