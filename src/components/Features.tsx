import {
  Brain,
  CloudRain,
  Bug
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Disease Scanner",
      icon: <Bug size={40} />,
      desc:
        "Detect cotton leaf diseases using EfficientNet-B3.",
    },
    {
      title: "Weather Intelligence",
      icon: <CloudRain size={40} />,
      desc:
        "Real-time weather and farming recommendations.",
    },
    {
      title: "AI Agronomist",
      icon: <Brain size={40} />,
      desc:
        "Chat with AI for crop advice and treatments.",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-14">
          Platform Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-8
              hover:border-green-500
              transition
              "
            >

              <div className="text-green-400">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 text-slate-400">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}