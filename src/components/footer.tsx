import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-20">

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold">
              Cotton
              <span className="text-green-500">
                AI
              </span>
            </h2>

            <p className="mt-4 text-slate-400">
              AI-powered cotton disease detection,
              weather intelligence and smart farming
              recommendations.
            </p>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="font-semibold text-lg mb-4">
              Navigation
            </h3>

            <div className="flex flex-col gap-3 text-slate-400">

              <Link to="/">Home</Link>

              <Link to="/detect">
                Detection
              </Link>

              <Link to="/weather">
                Weather
              </Link>

              <Link to="/chatbot">
                AI Assistant
              </Link>

            </div>

          </div>

          {/* Resources */}

          <div>

            <h3 className="font-semibold text-lg mb-4">
              Resources
            </h3>

            <div className="flex flex-col gap-3 text-slate-400">

              <Link to="/diseases">
                Disease Library
              </Link>

              <Link to="/about">
                About
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-semibold text-lg mb-4">
              Stay Connected
            </h3>

            <p className="text-slate-400">
              Smart farming powered by AI.
            </p>

            <button
              className="
              mt-5
              bg-green-600
              hover:bg-green-700
              px-5
              py-3
              rounded-xl
              font-semibold
              transition
              "
            >
              Get Started
            </button>

          </div>

        </div>

        {/* Bottom */}

        <div
          className="
          mt-12
          pt-6
          border-t
          border-slate-800
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          "
        >

          <p className="text-slate-500">
            © 2026 CottonAI. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2 mt-4 md:mt-0">

            <span className="w-2 h-2 bg-green-500 rounded-full"></span>

            <span className="text-slate-400 text-sm">
              System Status: Healthy
            </span>

          </div>

        </div>

      </div>

    </footer>
  );
}