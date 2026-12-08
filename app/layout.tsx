import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Sidebar } from "@/global/sidebar/sidebar";
import { Search } from "@/global/sidebar/search";
import { Footer } from "@/global/footer";
import { RouteTitle } from "@/global/route-title";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minkiya | 세상에는 솔루션이 너무 많다",
  description: "다양한 서비스를 한 곳에서 찾아보세요.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="min-h-screen md:flex md:items-start">
          <Sidebar>
            <Search />
          </Sidebar>
          <div className="flex min-h-screen min-w-0 flex-1 flex-col">
            <div className="flex-1">
              <RouteTitle />
              {children}
            </div>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
