
"use client";

import { Geist, Geist_Mono } from "next/font/google";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function AppContent({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [isChecking, setIsChecking] = useState(true);

  const isAuthPage =
    pathname === "/register" || pathname === "/login";

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn && !isAuthPage) {
      router.replace("/login");
      return;
    }

    if (isLoggedIn && isAuthPage) {
      router.replace("/");
      return;
    }

    setIsChecking(false);
  }, [pathname, isAuthPage, router]);

  if (isChecking) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium">
          Checking your student session...
        </p>
      </main>
    );
  }

  return (
    <>
      {!isAuthPage && <Navbar />}
      {children}
    </>
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AppContent>{children}</AppContent>
        </ThemeProvider>
      </body>
    </html>
  );
}
