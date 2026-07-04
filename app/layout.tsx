import type { Metadata } from 'next';

import Layout from '@/components/Layout';

import '@/styles/globals.css';
import '@/styles/themes.css';

export const metadata: Metadata = {
  title: {
    default: 'Elavazhagan S | Portfolio',
    template: 'Elavazhagan S | %s',
  },
  description:
    "Elavazhagan S is an Artificial Intelligence and Data Science student passionate about developing intelligent applications.",
  keywords: [
    'elavazhagan s',
    'elavazhagan',
    'data science portfolio',
    'ai developer',
    'artificial intelligence',
    'vscode-portfolio',
  ],
  openGraph: {
    title: "Elavazhagan S's Portfolio",
    description:
      "Artificial Intelligence and Data Science student passionate about developing intelligent applications.",
    images: ['https://imgur.com/4zi5KkQ.png'],
    url: 'https://vscode-portfolio.vercel.app',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

const themeScript = `
  (function() {
    const theme = localStorage.getItem('theme');
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
