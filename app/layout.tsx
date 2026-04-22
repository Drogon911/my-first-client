import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Создаю сайты, которые работают",
  description:
    "Разработка сайтов под ключ. Быстро, качественно, с заботой о вашем бизнесе.",
  openGraph: {
    title: "Создаю сайты, которые работают",
    description:
      "Разработка сайтов под ключ. Next.js, Tailwind CSS, TypeScript.",
    url: "https://my-first-client-phi.vercel.app",
    siteName: "ShweD2005",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Создаю сайты, которые работают",
    description: "Разработка сайтов под ключ. Быстро, качественно.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  );
}
