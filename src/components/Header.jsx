export default function Header({ darkMode, setDarkMode }) {
  return (
    <header
      className={`fixed top-0 left-0 w-full backdrop-blur-md shadow-lg z-50 transition-colors duration-300 ${
        darkMode ? "bg-black/80" : "bg-white/90"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1
          className={`font-bold text-xl transition-colors duration-300 ${
            darkMode ? "text-cyan-400" : "text-cyan-700"
          }`}
        >
          My Portfolio
        </h1>
        <div className="flex items-center gap-6">
          <nav
            className={`hidden md:flex gap-6 transition-colors duration-300 ${
              darkMode ? "text-cyan-400" : "text-cyan-700"
            }`}
          >
            <a href="#home" className="hover:text-cyan-500 transition">
              Home
            </a>
            <a href="#about" className="hover:text-cyan-500 transition">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-500 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-cyan-500 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-cyan-500 transition">
              Contact
            </a>
          </nav>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors duration-300 ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700 text-white"
                : "bg-gray-200 hover:bg-gray-300 text-black"
            }`}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
}
