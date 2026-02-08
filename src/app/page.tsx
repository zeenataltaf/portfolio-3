import Image from "next/image";
import FloatingImages from "@/components/FloatingImages";

export default function Home() {
  return (
    <section className="relative max-w-6xl mx-auto py-32 flex items-center">
      {/* Left side content */}
      <div className="flex-1">
        <FloatingImages />
        <h1 className="text-5xl font-bold">
          Hi, I'm <span className="text-cyan-400">Zeenat BB</span>
        </h1>
        <p className="mt-4 text-gray-300 max-w-xl">
          Frontend Developer | Next.js | AI Automation
        </p>
      </div>

      {/* Right side image with animation */}
      <div className="flex-1 relative">
        <Image
          src="/zeenatimage3.jpeg"
          alt="My Picture"
          width={400}
          height={400}
          className="rounded-full animate-flyIn"
        />
      </div>
    </section>
  );
}