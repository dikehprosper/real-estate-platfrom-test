import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from '@/components/Header';
import { AuthProvider } from '@/context/AuthContext';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'RealEstateHub',
  description: 'Browse, list, and manage real estate online',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className=
        {`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen`}
      >
        <AuthProvider>
          <Header />
          <main className="max-w-6xl mx-auto px-4 pt-15 pb-6">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}

