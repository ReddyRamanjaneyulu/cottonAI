import Navbar from "../components/Navbar";
import { diseases } from "../services/diseases";
import { useState } from "react";

export default function Diseases() {

  const [search, setSearch] =
    useState("");

  const filtered =
    diseases.filter((d) =>
      d.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 pt-32">

        <h1 className="text-6xl font-black">
          Pests & Diseases
        </h1>

        <p className="mt-4 text-slate-400">
          Cotton disease knowledge base
        </p>

        <input
          type="text"
          placeholder="Search disease..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
          mt-8
          w-full
          p-4
          rounded-2xl
          bg-white/5
          border
          border-white/10
          "
        />

        <div className="grid md:grid-cols-3 gap-8 mt-10">

          {filtered.map((disease) => (

            <div
              key={disease.name}
              className="
              bg-white/5
              rounded-3xl
              overflow-hidden
              border
              border-white/10
              hover:border-green-500
              transition
              "
            >

              <img
                src={disease.image}
                alt={disease.name}
                className="
                w-full
                h-56
                object-cover
                "
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold">
                  {disease.name}
                </h2>

                <span
                  className="
                  inline-block
                  mt-3
                  px-3
                  py-1
                  bg-red-500/20
                  text-red-400
                  rounded-full
                  "
                >
                  {disease.severity}
                </span>

                <h3 className="mt-5 font-semibold">
                  Symptoms
                </h3>

                <ul className="mt-2 text-slate-400">
                  {disease.symptoms.map(
                    (s) => (
                      <li key={s}>
                        • {s}
                      </li>
                    )
                  )}
                </ul>

                <h3 className="mt-5 font-semibold">
                  Treatment
                </h3>

                <ul className="mt-2 text-green-400">
                  {disease.treatment.map(
                    (t) => (
                      <li key={t}>
                        ✓ {t}
                      </li>
                    )
                  )}
                </ul>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}