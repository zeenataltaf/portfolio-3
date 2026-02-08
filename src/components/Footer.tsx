import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative z-10 text-center py-8 text-gray-400 border-t border-white/10">
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://github.com/your-github-username"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition-transform transform hover:scale-110"
          aria-label="GitHub"
        >
          <FaGithub size={26} />
        </a>

        <a
          href="https://www.linkedin.com/in/your-linkedin-username"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition-transform transform hover:scale-110"
          aria-label="LinkedIn"
        >
          <FaLinkedin size={26} />
        </a>

        <a
          href="https://wa.me/923XXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-green-400 transition-transform transform hover:scale-110"
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={26} />
        </a>
      </div>

      {/* Copyright */}
      <p className="text-sm">
        © {new Date().getFullYear()} Zeenat BB • All rights reserved
      </p>
    </footer>
  );
}
