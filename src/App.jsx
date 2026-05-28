import { useState } from "react";
import axios from "axios";

function App() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Voice Input
  const startVoiceInput = () => {

    const recognition =
      new window.webkitSpeechRecognition();

    recognition.lang = "te-IN";

    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      setMessage(transcript);
    };

    recognition.start();
  };

  // Send Message
  const sendMessage = async () => {

    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentMessage = message;

    setMessage("");

    setLoading(true);

    try {

      const response = await axios.post(
        "http://localhost:5000/chat",
        {
          message: currentMessage,
        }
      );

      const aiMessage = {
        sender: "ai",
        text: response.data.reply,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

      // AI Voice Reply
      const speech =
        new SpeechSynthesisUtterance(
          response.data.reply
        );

      speech.lang = "te-IN";

      window.speechSynthesis.speak(speech);

    } catch (error) {

      console.log(error);

      const errorMessage = {
        sender: "ai",
        text:
          "⚠️ Unable to connect to AI server. Please make sure backend is running on port 5000.",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white flex flex-col">

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 shadow-lg">

        <h1 className="text-3xl font-bold text-center">
          🏥 MediGuide AI
        </h1>

        <p className="text-center text-slate-400 mt-2 text-sm">
          Educational support only — not a replacement for professional medical advice.
        </p>

      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 max-w-4xl w-full mx-auto">

        {messages.length === 0 && (

          <div className="text-center mt-20 text-slate-500">

            <h2 className="text-2xl mb-3">
              👋 Welcome to MediGuide AI
            </h2>

            <p>
              Ask health-related questions safely and responsibly.
            </p>

          </div>

        )}

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex mb-4 ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`max-w-[80%] p-4 rounded-2xl shadow-lg whitespace-pre-wrap ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-slate-800 text-slate-100 rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>

          </div>

        ))}

        {/* AI Typing */}
        {loading && (

          <div className="flex justify-start mb-4">

            <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none">

              <p className="text-slate-300 animate-pulse">
                🤖 AI is typing...
              </p>

            </div>

          </div>

        )}

      </div>

      {/* Input Area */}
      <div className="border-t border-slate-800 bg-slate-900 p-4">

        <div className="max-w-4xl mx-auto flex gap-3 flex-wrap">

          <textarea
            className="flex-1 p-4 rounded-2xl bg-slate-800 text-white border border-slate-700 outline-none resize-none"
            rows="2"
            placeholder="Describe your symptoms..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
          />

          {/* Voice Button */}
          <button
            onClick={startVoiceInput}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-2xl"
          >
            🎤
          </button>

          {/* Ask AI Button */}
          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl font-semibold transition-all"
          >

            {loading
              ? "..."
              : "Ask AI"}

          </button>

        </div>

        {/* Emergency Warning */}
        <div className="max-w-4xl mx-auto mt-3">

          <div className="bg-red-600/20 border border-red-500 text-red-300 p-3 rounded-xl text-sm">

            🚨 If you are experiencing severe symptoms such as chest pain,
            breathing difficulty, stroke signs, or heavy bleeding,
            seek emergency medical care immediately.

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="text-center text-slate-500 text-sm py-3 border-t border-slate-800">
        Powered by React & Node.js • MediGuide AI
      </div>

    </div>
  );
}

export default App;