import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Scan", path: "/detect" },
    { name: "Weather", path: "/weather" },
    { name: "AI Assistant", path: "/chatbot" },
    { name: "Diseases", path: "/diseases" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-3xl font-black text-green-600 hover:scale-105 transition"
        >
          🌱 CottonAI
        </Link>

        <div className="hidden md:flex items-center gap-3">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`
                px-4
                py-2
                rounded-xl
                font-medium
                transition-all
                ${
                  location.pathname === link.path
                    ? "bg-green-600 text-white shadow-lg"
                    : "text-slate-700 hover:bg-green-50 hover:text-green-700"
                }
              `}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="/detect"
          className="hidden md:block bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg transition"
        >
          Scan Now
        </Link>
      </div>
    </nav>
  );
}