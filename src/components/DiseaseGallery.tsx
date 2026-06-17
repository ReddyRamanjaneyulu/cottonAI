const diseases = [
  {
    name: "Bacterial Blight",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
  },
  {
    name: "Fusarium Wilt",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
  },
  {
    name: "Verticillium Wilt",
    image:
      "https://images.unsplash.com/photo-1492496913980-501348b61469"
  },
  {
    name: "Healthy Leaf",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
  }
];

export default function DiseaseGallery() {
  return (
    <section className="py-16 md:py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Diseases We Detect
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {diseases.map((disease) => (

            <div
              key={disease.name}
              className="
                overflow-hidden
                rounded-3xl
                bg-white/5
                border border-white/10
                backdrop-blur-xl
                hover:scale-105
                transition
              "
            >

              <img
                src={disease.image}
                alt={disease.name}
                className="
                  h-56
                  w-full
                  object-cover
                "
              />

              <div className="p-6">

                <h3 className="text-xl font-semibold">
                  {disease.name}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}