export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-center py-6 mt-8">
      <p className="text-lg font-semibold text-cyan-400">Contact:+91 93534 04869</p>
      <p className="text-gray-400 text-sm mb-4">
        Building modern, responsive, and user-friendly web experiences.
      </p>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition"
        >
          🐱 GitHub
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-cyan-400 transition"
        >
          💼 LinkedIn
        </a>
        <a
          href="mailto:youremail@example.com"
          className="text-gray-400 hover:text-cyan-400 transition"
        >
          ✉️ Email
        </a>
      </div>

      {/* Copyright */}
      <p className="text-gray-500 text-xs">
        © {new Date().getFullYear()} Koushik . All rights reserved.
      </p>
    </footer>
  );
}
