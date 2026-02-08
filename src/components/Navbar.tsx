import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 bg-black/40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-xl text-purple-400">MyPortfolio</h1>
        <div className="space-x-6">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
