import Navbar from "../components/Navbar";
import { useState } from "react";
import { askAI } from "../services/chatbot";

export default function Chatbot() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!question.trim()) return;

    const userQuestion = question;

    setMessages(prev => [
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

      setMessages(prev => [
        ...prev,
        {
          role: "ai",
          text: reply,
        },
      ]);

    } catch (error) {

      console.error(error);

      setMessages(prev => [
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
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="pt-32 px-8">

        <div className="max-w-4xl mx-auto">

          <h1 className="text-6xl font-black">
            AI Agronomist
          </h1>

          <p className="mt-4 text-slate-400">
            Ask crop and disease related questions.
          </p>

          <div
            className="
            mt-10
            bg-white/5
            rounded-3xl
            p-6
            min-h-[500px]
            border
            border-white/10
            "
          >

            <div className="space-y-4">

              {messages.map((msg, idx) => (

                <div
                  key={idx}
                  className={
                    msg.role === "user"
                      ? "text-right"
                      : "text-left"
                  }
                >

                  <div
                    className={
                      msg.role === "user"
                        ? "inline-block px-5 py-3 rounded-2xl bg-green-500 text-black"
                        : "inline-block px-5 py-3 rounded-2xl bg-white/10"
                    }
                  >
                    {msg.text}
                  </div>

                </div>

              ))}

              {loading && (
                <div className="text-slate-400">
                  AI is typing...
                </div>
              )}

            </div>

          </div>

          <div className="flex gap-4 mt-6">

            <input
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              placeholder="Ask about cotton diseases..."
              className="
              flex-1
              p-4
              rounded-2xl
              bg-white/5
              border
              border-white/10
              "
            />

            <button
              onClick={sendMessage}
              className="
              px-8
              bg-green-500
              text-black
              font-bold
              rounded-2xl
              "
            >
              Send
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}