import Navbar from "../components/Navbar";
import { diseases } from "../services/diseases";
import { useState } from "react";

export default function Diseases() {
  const [search, setSearch] = useState("");

  const filtered = diseases.filter((disease) =>
    disease.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-32">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-6xl font-black text-slate-900">
            Pests & Diseases
          </h1>

          <p className="mt-4 text-slate-500 text-xl">
            Cotton Disease Knowledge Base
          </p>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search disease..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
          mt-8
          w-full
          p-4
          rounded-2xl
          bg-white
          border
          border-green-200
          shadow-sm
          focus:outline-none
          focus:ring-2
          focus:ring-green-500
          "
        />

        {/* Disease Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-10">

          {filtered.map((disease, index) => (

            <div
              key={index}
              className="
              bg-white
              rounded-[32px]
              overflow-hidden
              border
              border-green-100
              shadow-xl
              hover:shadow-green-200
              hover:-translate-y-1
              transition-all
              duration-300
              "
            >

              {disease.image && (
                <img
                  src={disease.image}
                  alt={disease.name}
                  className="
                  w-full
                  h-56
                  object-cover
                  "
                />
              )}

              <div className="p-6">

                <h2 className="text-2xl font-bold text-slate-900">
                  {disease.name}
                </h2>

                {disease.severity && (
                  <span
                    className="
                    inline-block
                    mt-3
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    font-semibold
                    bg-red-100
                    text-red-600
                    "
                  >
                    {disease.severity}
                  </span>
                )}

                {/* Symptoms */}
                <h3 className="mt-5 font-semibold text-slate-900">
                  Symptoms
                </h3>

                <ul className="mt-2 text-slate-600 space-y-1">

                  {disease.symptoms?.map(
                    (symptom: string, idx: number) => (
                      <li key={idx}>
                        • {symptom}
                      </li>
                    )
                  )}

                </ul>

                {/* Treatment */}
                <h3 className="mt-5 font-semibold text-slate-900">
                  Treatment
                </h3>

                <ul className="mt-2 text-green-700 space-y-1 font-medium">

                  {disease.treatment?.map(
                    (item: string, idx: number) => (
                      <li key={idx}>
                        ✓ {item}
                      </li>
                    )
                  )}

                </ul>

              </div>

            </div>

          ))}

        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">

            <h2 className="text-3xl font-bold text-slate-500">
              No Diseases Found
            </h2>

            <p className="mt-3 text-slate-400">
              Try another search keyword.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}