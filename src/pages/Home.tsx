import Navbar from "../components/Navbar";
import Stats from "../components/Stats";
import Features from "../components/Features";
import { useNavigate } from "react-router-dom";

export default function Home() {

  const navigate = useNavigate();

  return (

    <div className="bg-slate-950 text-white">

      <Navbar />

      <section
        className="
        min-h-screen
        flex
        items-center
        justify-center
        px-8
        relative
        overflow-hidden
        "
      >

        <div
          className="
          absolute
          top-20
          left-20
          w-96
          h-96
          bg-green-500/20
          blur-[150px]
          rounded-full
          "
        />

        <div
          className="
          absolute
          bottom-20
          right-20
          w-96
          h-96
          bg-cyan-500/20
          blur-[150px]
          rounded-full
          "
        />

        <div className="text-center max-w-5xl">

          <h1
            className="
            text-7xl
            md:text-8xl
            font-black
            "
          >
            Cotton
            <span className="text-green-400">
              AI
            </span>
          </h1>

          <p
            className="
            mt-8
            text-2xl
            text-slate-400
            "
          >
            AI Powered Cotton Disease Detection
          </p>

          <p
            className="
            mt-4
            text-slate-500
            max-w-2xl
            mx-auto
            "
          >
            Detect diseases instantly using
            EfficientNet-B3, Deep Learning,
            Computer Vision and PyTorch.
          </p>

          <div
            className="
            mt-10
            flex
            justify-center
            gap-6
            "
          >

            <button
              onClick={() =>
                navigate("/detect")
              }
              className="
              px-8
              py-4
              bg-green-500
              rounded-2xl
              font-bold
              "
            >
              Scan Leaf
            </button>

            <button
              onClick={() =>
                navigate("/diseases")
              }
              className="
              px-8
              py-4
              border
              border-white/20
              rounded-2xl
              "
            >
              Disease Library
            </button>

          </div>

        </div>

      </section>

      <Stats />

      <Features />

    </div>
  );
}