import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AnimatedBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
