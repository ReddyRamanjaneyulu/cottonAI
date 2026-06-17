import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {

  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">

      {/* Background Blur Effects */}
      <div className="absolute inset-0">

        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/20 rounded-full blur-3xl" />

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-black"
        >
      
        <h1 className="text-7xl font-black">
         Cotton
        <span className="text-green-600">
          AI
         </span>
         </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-xl text-slate-400"
        >
          Detect. Diagnose. Protect.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 text-slate-500 max-w-2xl mx-auto"
        >
          AI-powered cotton disease detection using
          EfficientNet-B3, Computer Vision and Deep Learning.
        </motion.p>

        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

          <button
            onClick={() => navigate("/detect")}
            className="
              px-8
              py-4
              rounded-2xl
              bg-green-600
              hover:bg-green-500
              font-semibold
            "
          >
            Start Detection
          </button>

          <button
            className="
              px-8
              py-4
              rounded-2xl
              border
              border-slate-700
              hover:border-green-500
            "
          >
            Live Demo
          </button>

        </div>

      </div>

    </section>
  );
}