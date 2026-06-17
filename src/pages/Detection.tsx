import { useState } from "react";
import { api } from "../services/api";
import Navbar from "../components/Navbar";
import jsPDF from "jspdf";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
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

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const predict = async () => {
    if (!image) {
      alert("Please select an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);

      const response = await api.post(
        "/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    if (!result) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("CottonAI Disease Report", 20, 20);

    doc.setFontSize(12);

    doc.text(
      `Disease: ${result.prediction}`,
      20,
      40
    );

    doc.text(
      `Confidence: ${result.confidence}%`,
      20,
      50
    );

    doc.text(
      `Severity: ${
        result.treatment?.severity || "Unknown"
      }`,
      20,
      60
    );

    doc.text(
      `Description: ${
        result.treatment?.description || ""
      }`,
      20,
      80
    );

    doc.text(
      `Symptoms: ${
        result.treatment?.symptoms || ""
      }`,
      20,
      100
    );

    let y = 120;

    result.treatment?.treatments?.forEach(
      (item: string) => {
        doc.text(`• ${item}`, 25, y);
        y += 10;
      }
    );

    doc.save(
      `${result.prediction}-report.pdf`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <Navbar />

      <div className="pt-32 px-4 md:px-8">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black text-slate-900">
            Cotton Disease Detection
          </h1>

          <p className="mt-4 text-slate-500 text-xl">
            Upload a cotton leaf image and let AI
            analyze it instantly.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Card */}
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
              <label
                className="
                block
                p-16
                border-2
                border-dashed
                border-green-500
                rounded-3xl
                text-center
                cursor-pointer
                hover:bg-green-50
                transition
                "
              >
                <div className="text-5xl md:text-8xl mb-6">
                  🌿
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  Upload Cotton Leaf
                </h3>

                <p className="mt-3 text-slate-500">
                  Click here to upload image
                </p>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="hidden"
                />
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
                hover:bg-green-700
                text-white
                rounded-2xl
                font-bold
                shadow-lg
                transition
                disabled:opacity-50
                "
              >
                {loading
                  ? "Analyzing..."
                  : "Analyze Leaf"}
              </button>
            </div>

            {/* Results Card */}
            <div
              className="
              bg-white
              p-8
              rounded-[32px]
              shadow-2xl
              border
              border-green-100
              "
            >
              {!result && !loading && (
                <h2 className="text-slate-400">
                  Upload a cotton leaf image and
                  click Analyze.
                </h2>
              )}

              {loading && (
                <div className="text-center py-20">
                  <div
                    className="
                    w-16
                    h-16
                    border-4
                    border-green-200
                    border-t-green-600
                    rounded-full
                    animate-spin
                    mx-auto
                    "
                  />

                  <h2 className="mt-6 text-2xl font-bold text-slate-900">
                    AI is analyzing...
                  </h2>
                </div>
              )}

              {result && (
                <>
                  {result.prediction ===
                  "Not a Cotton Leaf" ? (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                      <h2 className="text-3xl font-bold text-red-500">
                        Not a Cotton Leaf
                      </h2>

                      <p className="mt-4">
                        Please upload a clear cotton
                        leaf image.
                      </p>

                      <p className="mt-2">
                        Confidence:
                        {" "}
                        {result.confidence}%
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="text-6xl mb-4">
                        ✅
                      </div>

                      <h2 className="text-5xl font-black text-green-600">
                        {result.prediction}
                      </h2>

                      <p className="mt-4 text-xl font-semibold">
                        Confidence:
                        {" "}
                        {result.confidence}%
                      </p>

                      {/* Progress */}
                      <div className="mt-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>
                            Confidence
                          </span>

                          <span>
                            {result.confidence}%
                          </span>
                        </div>

                        <div className="w-full bg-slate-200 rounded-full h-4">
                          <div
                            className="bg-green-600 h-4 rounded-full transition-all duration-700"
                            style={{
                              width: `${result.confidence}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Severity */}
                      <div className="mt-5">
                        <span
                          className={`
                          px-4 py-2 rounded-full text-sm font-semibold
                          ${
                            result.treatment?.severity === "High"
                              ? "bg-red-100 text-red-600"
                              : result.treatment?.severity === "Medium"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-green-100 text-green-600"
                          }
                          `}
                        >
                          {result.treatment?.severity ||
                            "Unknown"}{" "}
                          Severity
                        </span>
                      </div>

                      {/* Description */}
                      <div className="mt-6 bg-slate-50 p-5 rounded-2xl">
                        <h3 className="font-bold mb-2">
                          Disease Description
                        </h3>

                        <p>
                          {result.treatment?.description}
                        </p>
                      </div>

                      {/* Symptoms */}
                      <div className="mt-4 bg-slate-50 p-5 rounded-2xl">
                        <h3 className="font-bold mb-2">
                          Symptoms
                        </h3>

                        <p>
                          {result.treatment?.symptoms}
                        </p>
                      </div>

                      {/* Treatments */}
                      {result.treatment
                        ?.treatments && (
                        <>
                          <h3 className="mt-6 text-xl font-semibold">
                            Recommended
                            Treatments
                          </h3>

                          <div className="mt-4 space-y-3">
                            {result.treatment.treatments.map(
                              (
                                item: string,
                                idx: number
                              ) => (
                                <div
                                  key={idx}
                                  className="
                                  bg-green-50
                                  p-4
                                  rounded-xl
                                  border
                                  border-green-100
                                  "
                                >
                                  ✅ {item}
                                </div>
                              )
                            )}
                          </div>
                        </>
                      )}

                      <div className="mt-6 text-sm text-slate-500">
                        Generated on:{" "}
                        {new Date().toLocaleString()}
                      </div>

                      <button
                        onClick={downloadReport}
                        className="
                        mt-6
                        w-full
                        py-4
                        bg-gradient-to-r
                        from-blue-600
                        to-indigo-600
                        text-white
                        rounded-2xl
                        font-bold
                        shadow-lg
                        hover:scale-[1.02]
                        transition-all
                        duration-300
                        "
                      >
                        📄 Download Report
                      </button>

                      {/* Chart */}
                      {result?.all_probs && (
                        <div className="mt-10">
                          <h3 className="text-xl font-semibold mb-4">
                            Prediction
                            Confidence
                          </h3>

                          <Bar
                            data={{
                              labels:
                                result.all_probs.map(
                                  (p: any) =>
                                    p.class
                                ),
                              datasets: [
                                {
                                  label:
                                    "Confidence %",
                                  data:
                                    result.all_probs.map(
                                      (
                                        p: any
                                      ) =>
                                        p.prob
                                    ),
                                  backgroundColor:
                                    "#16a34a",
                                },
                              ],
                            }}
                            options={{
                              responsive:
                                true,
                              plugins: {
                                legend: {
                                  display:
                                    false,
                                },
                              },
                              scales: {
                                y: {
                                  beginAtZero:
                                    true,
                                  max: 100,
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
    </div>
  );
}