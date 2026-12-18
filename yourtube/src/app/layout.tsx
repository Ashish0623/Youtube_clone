import type { Metadata } from "next";
import { UserProvider } from "@/context/UserContext";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "YourTube",
  description: "YouTube Clone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <Header />

          <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </UserProvider>
      </body>
    </html>
  );
}
