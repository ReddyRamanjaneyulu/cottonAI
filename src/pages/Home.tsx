
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import Stats from "../components/Stats";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-50 via-white to-green-50">

      <Navbar />

      {/* Hero */}

      <section className="pt-40 pb-24 px-4 md:px-8 relative overflow-hidden">

        <div
          className="
          absolute
          top-20
          left-20
          w-96
          h-96
          bg-green-300/20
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
          bg-emerald-300/20
          blur-[150px]
          rounded-full
          "
        />

        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium">
            🌱 AI Powered Agriculture Platform
          </span>

          <h1 className="mt-8 text-6xl md:text-5xl md:text-8xl font-black text-slate-900">
            Cotton
            <span className="text-green-600">
              AI
            </span>
          </h1>

          <p className="mt-8 text-2xl text-slate-600">
            Smart Cotton Disease Detection
          </p>

          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            Detect cotton diseases instantly using
            Artificial Intelligence, Computer Vision,
            Weather Intelligence and Smart Farming
            Recommendations.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <button
              onClick={() => navigate("/detect")}
              className="
              px-4 md:px-8
              py-4
              rounded-2xl
              bg-green-600
              hover:bg-green-700
              text-white
              font-bold
              shadow-lg
              "
            >
              📷 Scan Cotton Leaf
            </button>

            <button
              onClick={() => navigate("/weather")}
              className="
              px-4 md:px-8
              py-4
              rounded-2xl
              border
              border-green-200
              bg-white
              text-slate-800
              "
            >
              🌤 Weather Dashboard
            </button>

          </div>

        </motion.div>

      </section>

      {/* Quick Access */}

      <section className="pb-24 px-4 md:px-8">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center text-slate-900 mb-4">
            Everything Farmers Need
          </h2>

          <p className="text-center text-slate-500 mb-16">
            AI tools for smarter cotton farming
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <motion.div
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/detect")}
              className="
              cursor-pointer
              bg-white
              p-8
              rounded-3xl
              shadow-lg
              border border-green-100
              "
            >
              <div className="text-5xl mb-5">📷</div>

              <h3 className="text-2xl font-bold">
                Scan Leaf
              </h3>

              <p className="mt-3 text-slate-500">
                Upload a cotton leaf image and get instant disease detection.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/weather")}
              className="
              cursor-pointer
              bg-white
              p-8
              rounded-3xl
              shadow-lg
              border border-green-100
              "
            >
              <div className="text-5xl mb-5">🌤</div>

              <h3 className="text-2xl font-bold">
                Weather
              </h3>

              <p className="mt-3 text-slate-500">
                Live weather updates and smart spray recommendations.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/chatbot")}
              className="
              cursor-pointer
              bg-white
              p-8
              rounded-3xl
              shadow-lg
              border border-green-100
              "
            >
              <div className="text-5xl mb-5">🤖</div>

              <h3 className="text-2xl font-bold">
                AI Assistant
              </h3>

              <p className="mt-3 text-slate-500">
                Ask farming questions and receive instant AI guidance.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/diseases")}
              className="
              cursor-pointer
              bg-white
              p-8
              rounded-3xl
              shadow-lg
              border border-green-100
              "
            >
              <div className="text-5xl mb-5">🦠</div>

              <h3 className="text-2xl font-bold">
                Diseases
              </h3>

              <p className="mt-3 text-slate-500">
                Browse symptoms, prevention and treatment methods.
              </p>
            </motion.div>

          </div>

        </div>

      </section>

      <Stats />

      <section className="py-24 px-4 md:px-8">

  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center text-slate-900 mb-4">
      How CottonAI Works
    </h2>

    <p className="text-center text-slate-500 mb-16">
      Detect diseases in 3 simple steps
    </p>

    <div className="grid md:grid-cols-3 gap-10">

      <div className="bg-white rounded-3xl p-8 shadow-lg border border-green-100 text-center">

        <div className="text-6xl mb-6">
          📷
        </div>

        <h3 className="text-2xl font-bold">
          Upload Leaf
        </h3>

        <p className="mt-4 text-slate-500">
          Upload a cotton leaf image from your device.
        </p>

      </div>

      <div className="bg-white rounded-3xl p-8 shadow-lg border border-green-100 text-center">

        <div className="text-6xl mb-6">
          🤖
        </div>

        <h3 className="text-2xl font-bold">
          AI Analysis
        </h3>

        <p className="mt-4 text-slate-500">
          EfficientNet-B3 analyzes the image instantly.
        </p>

      </div>

      <div className="bg-white rounded-3xl p-8 shadow-lg border border-green-100 text-center">

        <div className="text-6xl mb-6">
          🌱
        </div>

        <h3 className="text-2xl font-bold">
          Get Treatment
        </h3>

        <p className="mt-4 text-slate-500">
          Receive disease details and treatment recommendations.
        </p>

      </div>

    </div>

  </div>

</section>

<section className="py-24 px-4 md:px-8">

  <div className="max-w-7xl mx-auto">

    <div
      className="
      bg-gradient-to-r
      from-green-600
      to-emerald-500
      rounded-[40px]
      p-12
      text-white
      shadow-2xl
      "
    >

      <div className="grid lg:grid-cols-2 gap-10 items-center">

        <div>

          <h2 className="text-5xl font-black">
            Live Weather Intelligence
          </h2>

          <p className="mt-6 text-green-50 text-lg">
            Get real-time weather updates and spray
            recommendations before applying pesticides.
          </p>

          <button
            onClick={() => navigate("/weather")}
            className="
            mt-8
            bg-white
            text-green-700
            px-6
            py-3
            rounded-2xl
            font-bold
            "
          >
            View Weather
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
            <h3 className="text-4xl font-bold">
              28°C
            </h3>
            <p>Temperature</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
            <h3 className="text-4xl font-bold">
              69%
            </h3>
            <p>Humidity</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
            <h3 className="text-4xl font-bold">
              1.5
            </h3>
            <p>Wind Speed</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
            <h3 className="text-2xl font-bold">
              ✅ Good
            </h3>
            <p>Spraying Time</p>
          </div>

        </div>

      </div>

    </div>

  </div>

</section>


<section className="py-24 px-4 md:px-8">

  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center text-slate-900 mb-4">
      AI Disease Detection
    </h2>

    <p className="text-center text-slate-500 mb-16">
      Upload → Analyze → Get Results
    </p>

    <div className="grid lg:grid-cols-2 gap-12 items-center">

      {/* Left */}

      <div>

        <div className="space-y-8">

          <div className="flex gap-5">

            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center text-white text-2xl">
              1
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Upload Cotton Leaf
              </h3>

              <p className="text-slate-500 mt-2">
                Upload an image from your phone or computer.
              </p>
            </div>

          </div>

          <div className="flex gap-5">

            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center text-white text-2xl">
              2
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                AI Analysis
              </h3>

              <p className="text-slate-500 mt-2">
                EfficientNet-B3 analyzes disease symptoms.
              </p>
            </div>

          </div>

          <div className="flex gap-5">

            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center text-white text-2xl">
              3
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Treatment Advice
              </h3>

              <p className="text-slate-500 mt-2">
                Get disease name, confidence score and treatment.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Right */}

      <div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-green-100">

          <div className="bg-green-50 rounded-2xl p-10 text-center">

            <div className="text-4xl md:text-7xl">
              🌿
            </div>

            <h3 className="mt-6 text-3xl font-bold text-green-700">
              Bacterial Blight
            </h3>

            <p className="mt-2 text-slate-500">
              Confidence: 96.4%
            </p>

            <div className="mt-6 bg-green-600 text-white py-3 rounded-xl">
              Recommended Treatment Available
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

<section className="py-24 px-4 md:px-8">

  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center text-slate-900 mb-4">
      Powerful Features
    </h2>

    <p className="text-center text-slate-500 mb-16">
      Everything you need for smarter cotton farming
    </p>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
        <div className="text-5xl mb-5">🤖</div>
        <h3 className="text-2xl font-bold">AI Detection</h3>
        <p className="mt-3 text-slate-500">
          Detect cotton diseases instantly with deep learning.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
        <div className="text-5xl mb-5">🌤</div>
        <h3 className="text-2xl font-bold">Live Weather</h3>
        <p className="mt-3 text-slate-500">
          Get weather updates and spraying recommendations.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
        <div className="text-5xl mb-5">💬</div>
        <h3 className="text-2xl font-bold">AI Assistant</h3>
        <p className="mt-3 text-slate-500">
          Ask farming questions anytime.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
        <div className="text-5xl mb-5">📚</div>
        <h3 className="text-2xl font-bold">Disease Library</h3>
        <p className="mt-3 text-slate-500">
          Browse disease symptoms and treatments.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
        <div className="text-5xl mb-5">⚡</div>
        <h3 className="text-2xl font-bold">Fast Results</h3>
        <p className="mt-3 text-slate-500">
          AI predictions generated in seconds.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
        <div className="text-5xl mb-5">📈</div>
        <h3 className="text-2xl font-bold">High Accuracy</h3>
        <p className="mt-3 text-slate-500">
          Trained on thousands of cotton leaf images.
        </p>
      </div>

    </div>

  </div>

</section>

      {/* Testimonials */}

      <section className="py-24 px-4 md:px-8">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-slate-950 to-slate-900 rounded-[40px] p-16 text-white">

          <h2 className="text-center text-5xl font-bold italic mb-16">
            Empowering Farmers With AI
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-slate-800/40 border border-white/10 rounded-3xl p-8">
              <p className="text-slate-300 italic">
                CottonAI helped me identify leaf diseases within seconds and saved my crop.
              </p>
              <h4 className="mt-6 font-bold">Rajesh Kumar</h4>
              <p className="text-green-400 text-sm">Cotton Farmer</p>
            </div>

            <div className="bg-slate-800/40 border border-green-500/50 rounded-3xl p-8">
              <p className="text-slate-300 italic">
                The AI Assistant provides instant farming advice and treatment recommendations.
              </p>
              <h4 className="mt-6 font-bold">Ananya Rao</h4>
              <p className="text-green-400 text-sm">Agriculture Expert</p>
            </div>

            <div className="bg-slate-800/40 border border-white/10 rounded-3xl p-8">
              <p className="text-slate-300 italic">
                Weather predictions helped me avoid unnecessary pesticide spraying.
              </p>
              <h4 className="mt-6 font-bold">Sunita Devi</h4>
              <p className="text-green-400 text-sm">Farm Owner</p>
            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}