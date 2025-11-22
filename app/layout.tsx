import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header, ProtectedRoute } from "./components";
import { AuthProvider } from "./contexts/AuthContext";
import { IntlProvider } from "./providers/IntlProvider";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Test App",
  description: "A Next.js test app",
};

export default function RootLayout({
  children,
  params: { locale = "en" },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <html lang={locale}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <AuthProvider>
          <IntlProvider locale={locale}>
            <Header />
            <main className="grow">
              <ProtectedRoute>{children}</ProtectedRoute>
            </main>
          </IntlProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
