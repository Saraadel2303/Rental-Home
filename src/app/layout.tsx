
import { Metadata } from "next";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Poppins } from "next/font/google";
import ReactQueryProvider from "../providers/ReactQueryProvider";
import { SessionProvider } from "next-auth/react";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Rental Home",
  description: "Find the best rental homes easily",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`flex flex-col min-h-screen ${poppins.className}`}>
        <SessionProvider>
          <ReactQueryProvider>
          <Navigation />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </ReactQueryProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
