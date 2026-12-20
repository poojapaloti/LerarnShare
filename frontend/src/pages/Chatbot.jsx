
import React, { useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";

export default function Chatbot() {
  const [input, setInput] = useState("");

  const [chat, setChat] = useState([
    {
      role: "assistant",
      content:
        "Hello! I am LearnShare AI. Ask me about programming, engineering subjects, technology or college projects."
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    const history = chat.slice(-8);

    const updatedChat = [
      ...chat,
      {
        role: "user",
        content: question
      }
    ];

    setChat(updatedChat);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/chatbot/ask", {
        message: question,
        history
      });

      const answer = response.data.reply;

      if (!response.data.success || !answer) {
        throw new Error(
          response.data.message || "No answer received."
        );
      }

      setChat([
        ...updatedChat,
        {
          role: "assistant",
          content: answer
        }
      ]);

    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Unable to connect to LearnShare AI.";

      setError(errorMessage);

      setChat([
        ...updatedChat,
        {
          role: "assistant",
          content: "Sorry, I could not answer your question. Please check the error message and try again."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="content-card chatbot-card">

        <h1>LearnShare AI Assistant</h1>

        <p>
          Your AI learning assistant for programming,
          engineering subjects and projects.
        </p>

        {error && (
          <StatusMessage
            type="error"
            message={error}
          />
        )}

        <div className="chat-window">

          {chat.map((item, index) => (
            <div
              key={index}
              className={`chat-message ${item.role}`}
            >
              <strong>
                {item.role === "user"
                  ? "You"
                  : "LearnShare AI"}
              </strong>

              <p style={{ whiteSpace: "pre-wrap" }}>
                {item.content}
              </p>
            </div>
          ))}

          {loading && (
            <div className="chat-message assistant">
              LearnShare AI is preparing your answer...
            </div>
          )}

        </div>

        <form
          onSubmit={sendMessage}
          className="chat-input-form"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask any programming or project question..."
            disabled={loading}
          />

          <button
            type="submit"
            className="primary-btn"
            disabled={loading || !input.trim()}
          >
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>

      </div>
    </div>
  );
}
