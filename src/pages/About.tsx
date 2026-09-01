
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">

      <Navbar />

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-32">

        {/* Hero Section */}

        <div className="text-center">

          <div className="text-5xl md:text-8xl mb-6">
            🌿
          </div>

          <h1 className="text-6xl font-black text-slate-900">
            About CottonAI
          </h1>

          <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
            CottonAI is an intelligent farming assistant designed to help
            cotton farmers detect diseases, analyze weather conditions,
            receive expert recommendations, and improve crop productivity
            using Artificial Intelligence.
          </p>

        </div>

        {/* Features */}

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <div className="text-5xl mb-4">
              🔍
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Disease Detection
            </h2>

            <p className="mt-4 text-slate-600">
              Upload cotton leaf images and instantly detect diseases
              using deep learning models trained on cotton crop datasets.
            </p>

          </div>

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <div className="text-5xl mb-4">
              ☁️
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Smart Weather
            </h2>

            <p className="mt-4 text-slate-600">
              Get real-time weather insights, disease risk analysis,
              irrigation suggestions and spraying recommendations.
            </p>

          </div>

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <div className="text-5xl mb-4">
              🤖
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              AI Agronomist
            </h2>

            <p className="mt-4 text-slate-600">
              Ask questions about diseases, fertilizers, weather,
              crop management and receive AI-powered farming advice.
            </p>

          </div>

        </div>

        {/* Mission */}

        <div
          className="
          mt-16
          bg-white
          p-10
          rounded-[32px]
          shadow-xl
          border
          border-green-100
          "
        >

          <h2 className="text-4xl font-black text-green-700">
            Our Mission
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Our mission is to empower cotton farmers with modern AI tools
            that simplify disease diagnosis, improve crop health monitoring,
            reduce losses, and support sustainable farming practices.
          </p>

        </div>

        {/* Technology */}

        <div
          className="
          mt-12
          bg-white
          p-10
          rounded-[32px]
          shadow-xl
          border
          border-green-100
          "
        >

          <h2 className="text-4xl font-black text-green-700">
            Technologies Used
          </h2>

          <div className="grid md:grid-cols-4 gap-4 mt-8">

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              React
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              TypeScript
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              Flask
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              Deep Learning
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              Gemini AI
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              OpenWeather API
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              Tailwind CSS
            </div>

            <div className="bg-green-50 p-4 rounded-xl text-center font-semibold">
              Chart.js
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
