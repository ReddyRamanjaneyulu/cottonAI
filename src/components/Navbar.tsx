import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-slate-950/80
      backdrop-blur-xl
      border-b
      border-white/10
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-8
        py-4
        flex
        justify-between
        items-center
        "
      >
        <h1
          className="
          text-3xl
          font-black
          text-green-400
          "
        >
          CottonAI
        </h1>

        <div className="flex gap-8">

          <Link to="/">Home</Link>

          <Link to="/detect">
            Disease Scanner
          </Link>

          <Link to="/weather">
            Weather
          </Link>

          <Link to="/chatbot">
            AI Chatbot
          </Link>

          <Link to="/diseases">
            Diseases
          </Link>

          <Link to="/about">
            About
          </Link>

        </div>

      </div>
    </nav>
  );
}