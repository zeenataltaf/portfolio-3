"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative max-w-6xl mx-auto py-24 flex flex-col md:flex-row items-center gap-16">
      
      {/* LEFT CONTENT */}
      <div className="flex-1">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <p className="text-gray-300 leading-relaxed">
          I build modern web apps using <span className="text-cyan-400">Next.js</span>,{" "}
          <span className="text-cyan-400">TypeScript</span>,{" "}
          <span className="text-cyan-400">Tailwind CSS</span>, AI agents and
          automation tools. I focus on creating fast, scalable and visually
          engaging digital experiences.
        </p>
      </div>

      {/* RIGHT FLOATING IMAGES */}
      <div className="flex-1 relative h-105 hidden md:block">
        
        {/* Image 1 */}
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-0 right-16"
        >
          <Image
            src="/pic 1.jfif"
            alt="About image 1"
            width={180}
            height={180}
            className="rounded-2xl shadow-xl"
          />
        </motion.div>

        {/* Image 2 */}
        <motion.div
          initial={{ x: 160, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="absolute top-28 right-0"
        >
          <Image
            src="/pic 2.jfif"
            alt="About image 2"
            width={200}
            height={200}
            className="rounded-2xl shadow-xl"
          />
        </motion.div>

        {/* Image 3 */}
        <motion.div
          initial={{ x: 140, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute bottom-0 right-20"
        >
          <Image
            src="/pic 3.jpg"
            alt="About image 3"
            width={170}
            height={170}
            className="rounded-2xl shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
