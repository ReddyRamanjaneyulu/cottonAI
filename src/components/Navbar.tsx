import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Scan", path: "/detect" },
    { name: "Weather", path: "/weather" },
    { name: "AI Assistant", path: "/chatbot" },
    { name: "Diseases", path: "/diseases" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-green-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-4 md:px-8 py-4 flex justify-between items-center">
          
          <Link
            to="/"
            className="text-2xl md:text-3xl font-black text-green-600"
          >
            🌱 CottonAI
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  location.pathname === link.path
                    ? "bg-green-600 text-white shadow-lg"
                    : "text-slate-700 hover:bg-green-50 hover:text-green-700"
                }`}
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-slate-700"
          >
            <Menu size={30} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setOpen(false)}
          />

          <div className="fixed left-0 top-0 h-full w-72 bg-white z-50 shadow-xl p-5">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-green-600">
                🌱 CottonAI
              </h2>

              <button onClick={() => setOpen(false)}>
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl font-medium ${
                    location.pathname === link.path
                      ? "bg-green-600 text-white"
                      : "hover:bg-green-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/detect"
                onClick={() => setOpen(false)}
                className="mt-4 bg-green-600 text-white text-center py-3 rounded-xl font-semibold"
              >
                📸 Scan Now
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}