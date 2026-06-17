import Navbar from "../components/Navbar";
import { useState } from "react";
import { askAI } from "../services/chatbot";
import { Mic } from "lucide-react";

export default function Chatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const speak = (text: string) => {
  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
};

const startListening = () => {
  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech recognition not supported");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = (event: any) => {
    const transcript =
      event.results[0][0].transcript;

    setQuestion(transcript);
  };
};

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const reply = await askAI(userQuestion);
      speak(reply);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Sorry, I couldn't generate a response.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <Navbar />

      <div className="pt-32 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}

          <div className="text-center">
            <h1 className="text-6xl font-black text-slate-900">
              AI Agronomist
            </h1>

            <p className="mt-4 text-slate-500 text-xl">
              Ask crop, disease, weather and farming related questions.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {[
                "How to treat bacterial blight?",
                "Best fertilizer for cotton?",
                "Why are leaves turning yellow?",
                "Best time for spraying?",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setQuestion(item)}
                  className="
                  px-4
                  py-2
                  bg-green-100
                  text-green-700
                  rounded-full
                  font-medium
                  hover:bg-green-200
                  transition
                  "
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Container */}

          <div
            className="
            mt-10
            bg-white
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            overflow-hidden
            "
          >
            {/* Messages */}

            <div
              className="
              p-8
              h-[500px]
              overflow-y-auto
              space-y-4
              "
            >
              {messages.length === 0 && (
                <div className="text-center text-slate-400 mt-20">
                  <div className="text-6xl mb-4">🤖</div>

                  <h2 className="text-2xl font-bold">
                    AI Agronomist Ready
                  </h2>

                  <p className="mt-3">
                    Ask me anything about cotton farming,
                    diseases, fertilizers or weather.
                  </p>
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={
                    msg.role === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      msg.role === "user"
                        ? `
                        max-w-[75%]
                        px-5
                        py-3
                        rounded-2xl
                        bg-green-600
                        text-white
                        shadow-md
                        `
                        : `
                        max-w-[75%]
                        px-5
                        py-3
                        rounded-2xl
                        bg-slate-100
                        text-slate-800
                        border
                        border-slate-200
                        `
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div
                    className="
                    px-5
                    py-3
                    rounded-2xl
                    bg-slate-100
                    text-slate-700
                    border
                    border-slate-200
                    "
                  >
                    🤖 AI Agronomist is thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Input */}

            <form
              className="p-6 border-t border-green-100 flex gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
            >
              <input
                value={question}
                onChange={(e) =>
                  setQuestion(e.target.value)
                }
                placeholder="Ask about cotton diseases, fertilizers, weather..."
                className="
                flex-1
                p-4
                rounded-2xl
                border
                border-green-200
                focus:outline-none
                focus:ring-2
                focus:ring-green-500
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                px-4 md:px-8
                py-4
                bg-green-600
                hover:bg-green-700
                text-white
                font-bold
                rounded-2xl
                shadow-lg
                transition
                disabled:opacity-50
                "
              >
                Send
              </button>
              <button
  type="button"
  onClick={startListening}
  className="
  px-5
  py-4
  bg-blue-600
  hover:bg-blue-700
  text-white
  rounded-2xl
  shadow-lg
  "
>
  <Mic size={20} />
</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}