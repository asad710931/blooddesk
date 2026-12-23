import type { Metadata } from "next";
import { Geist, Geist_Mono,Nunito } from "next/font/google";
import "./appStyle.css";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Blood Donation System",
  description: "A community that shows up. Lifeline makes it easier to connect people who need blood with people ready to donate. One simple act can change everything.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <meta name="viewport" content="width=device-width, initial-scale=1" maximum-scale="1" user-scalable="no" />
      <body className="h-auto flex flex-col bg-gray-100 text-slate-800 dark:text-white dark:bg-slate-950" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
