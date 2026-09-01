export default function Stats() {
  const stats = [
    {
      value: "95.94%",
      label: "Validation Accuracy",
    },
    {
      value: "94.80%",
      label: "Test Accuracy",
    },
    {
      value: "6404+",
      label: "Images Trained",
    },
    {
      value: "8",
      label: "Disease Classes",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          Model Performance
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item) => (

            <div
              key={item.label}
              className="
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              rounded-3xl
              p-8
              text-center
              "
            >

              <h3 className="text-4xl font-black text-green-400">
                {item.value}
              </h3>

              <p className="mt-3 text-slate-400">
                {item.label}
              </p>

            </div>

          ))}

        </div>
      </div>
    </section>
  );
}