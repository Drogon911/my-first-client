import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Создаю сайты, которые работают",
  description:
    "Разработка сайтов под ключ. Быстро, качественно, с заботой о вашем бизнесе.",
  generator: "ShweetD2005",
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
