import { useState } from "react";
import { api } from "../services/api";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function Detection() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    console.log("Selected file:", file);

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const predict = async () => {
    console.log("Predict button clicked");
    console.log("Image:", image);

    if (!image) {
      alert("Please select an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);

      console.log("Sending request...");

      const response = await api.post(
        "/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response:", response.data);

      setResult(response.data);
    } catch (error: any) {
      console.error("API Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
      }

      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Cotton Disease Detection
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Upload Card */}
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10">

            <label
              className="
              block
              p-10
              border-2
              border-dashed
              border-green-500
              rounded-2xl
              text-center
              cursor-pointer
              hover:bg-green-500/10
              "
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
              />

              📷 Upload Cotton Leaf Image
            </label>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="
                mt-6
                w-full
                h-96
                object-cover
                rounded-2xl
                "
              />
            )}

            <button
              onClick={predict}
              disabled={loading}
              className="
              mt-6
              w-full
              py-4
              bg-green-600
              rounded-2xl
              font-bold
              hover:bg-green-500
              disabled:opacity-50
              "
            >
              {loading
                ? "Analyzing..."
                : "Analyze Leaf"}
            </button>

          </div>

          {/* Results Card */}
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10">

            {!result && !loading && (
              <h2 className="text-slate-400">
                Upload a cotton leaf image and click Analyze.
              </h2>
            )}

            {loading && (
              <h2 className="text-2xl">
                Analyzing...
              </h2>
            )}

            {result && (
  <>
    {result.prediction === "Not a Cotton Leaf" ? (

      <div className="bg-red-500/10 border border-red-500 rounded-2xl p-6">

        <h2 className="text-3xl font-bold text-red-400">
          Not a Cotton Leaf
        </h2>

        <p className="mt-4">
          Please upload a clear cotton leaf image.
        </p>

        <p className="mt-2">
          Confidence: {result.confidence}%
        </p>

      </div>

    ) : (

      <>
        <h2 className="text-4xl font-bold text-green-400">
          {result.prediction}
        </h2>

        <p className="mt-4 text-xl">
          Confidence: {result.confidence}%
        </p>

        <div className="mt-4">

          <span
            className={`
              px-4 py-2 rounded-full text-sm font-semibold
              ${
                result.treatment?.severity === "High"
                  ? "bg-red-500/20 text-red-400"
                  : result.treatment?.severity === "Medium"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-green-500/20 text-green-400"
              }
            `}
          >
            {result.treatment?.severity || "Unknown"} Severity
          </span>

        </div>

        <p className="mt-6">
          {result.treatment?.description}
        </p>

        <p className="mt-4">
          {result.treatment?.symptoms}
        </p>

        {result.treatment?.treatments && (

          <>
            <h3 className="mt-6 text-xl font-semibold">
              Recommended Treatments
            </h3>

            <ul className="mt-3 list-disc list-inside">

              {result.treatment.treatments.map(
                (
                  item: string,
                  idx: number
                ) => (

                  <li key={idx}>
                    {item}
                  </li>

                )
              )}

            </ul>

          </>

        )}

        {result?.all_probs && (

          <div className="mt-10">

            <h3 className="text-xl font-semibold mb-4">
              Prediction Confidence
            </h3>

            <Bar
              data={{
                labels: result.all_probs.map(
                  (p: any) => p.class
                ),
                datasets: [
                  {
                    label: "Confidence %",
                    data: result.all_probs.map(
                      (p: any) => p.prob
                    ),
                  },
                ],
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    display: true,
                  },
                },
              }}
            />

          </div>

        )}

      </>

    )}

  </>
)}

          </div>

        </div>

      </div>

    </div>
  );
}