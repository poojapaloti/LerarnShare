
import React, { useEffect, useState } from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";

export default function Messages() {
  const { user } = useAuth();

  const [threads, setThreads] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [conversation, setConversation] = useState([]);

  const [teacherId, setTeacherId] = useState("");
  const [subject, setSubject] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [reply, setReply] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isStudent = user?.role === "student";

  const loadThreads = async () => {
    try {
      const res = await api.get("/messages/threads");

      setThreads(
        Array.isArray(res.data)
          ? res.data
          : res.data.threads || []
      );

      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load conversations."
      );
    }
  };

  const openThread = async (thread) => {
    try {
      setLoading(true);

      const res = await api.get(`/messages/threads/${thread.id}`);

      setSelected(thread);

      setConversation(
        Array.isArray(res.data)
          ? res.data
          : res.data.messages || []
      );

      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to open conversation."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadThreads();

    if (isStudent) {
      api.get("/users/teachers")
        .then((res) => {
          setTeachers(
            Array.isArray(res.data) ? res.data : []
          );
        })
        .catch(() => setTeachers([]));
    }
  }, [isStudent]);

  const startConversation = async (e) => {
    e.preventDefault();

    if (!teacherId || !subject.trim() || !newMessage.trim()) {
      setError("Please select a teacher, subject and message.");
      return;
    }

    try {
      setError("");
      setMessage("");

      await api.post("/messages/threads", {
        teacher_id: teacherId,
        subject: subject.trim(),
        message: newMessage.trim()
      });

      setTeacherId("");
      setSubject("");
      setNewMessage("");

      setMessage("Conversation started successfully.");

      await loadThreads();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to start conversation."
      );
    }
  };

  const sendReply = async (e) => {
    e.preventDefault();

    if (!reply.trim() || !selected) return;

    try {
      setError("");
      setMessage("");

      await api.post(`/messages/threads/${selected.id}`, {
        message: reply.trim()
      });

      setReply("");
      setMessage("Message sent successfully.");

      await openThread(selected);
      await loadThreads();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to send message."
      );
    }
  };

  return (
    <div className="page-container">
      <h1>{isStudent ? "Teacher Messages" : "Teacher Inbox"}</h1>

      <p>
        {isStudent
          ? "Communicate with teachers and get help with your learning."
          : "View student conversations and reply to their questions."}
      </p>

      {message && (
        <StatusMessage type="success" message={message} />
      )}

      {error && (
        <StatusMessage type="error" message={error} />
      )}

      {isStudent && (
        <div className="content-card">
          <h2>Start New Conversation</h2>

          <form onSubmit={startConversation} className="form-stack">
            <select
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              required
            >
              <option value="">Select a teacher</option>

              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name} ({teacher.email})
                </option>
              ))}
            </select>

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Conversation subject"
              required
            />

            <textarea
              rows="3"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Write your message..."
              required
            />

            <button type="submit" className="primary-btn">
              Start Conversation
            </button>
          </form>
        </div>
      )}

      <div className="content-card">
        <h2>Your Conversations</h2>

        {threads.length === 0 ? (
          <p>No conversations available yet.</p>
        ) : (
          <div className="item-list">
            {threads.map((thread) => (
              <button
                type="button"
                key={thread.id}
                className="item-card thread-button"
                onClick={() => openThread(thread)}
              >
                <span>
                  <strong>
                    {thread.subject || "Conversation"}
                  </strong>

                  <small>
                    {isStudent
                      ? thread.teacher_name || "Teacher"
                      : thread.student_name || "Student"}
                  </small>
                </span>

                <span>Open</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div className="content-card">
          <h2>{selected.subject || "Conversation"}</h2>

          {loading ? (
            <p>Loading conversation...</p>
          ) : (
            <>
              <div className="conversation-list">
                {conversation.length === 0 ? (
                  <p>No messages in this conversation yet.</p>
                ) : (
                  conversation.map((item) => (
                    <div
                      className="message-bubble"
                      key={item.id}
                    >
                      <p>{item.message}</p>

                      <small>
                        {item.sender_name || "User"}
                        {" · "}
                        {item.sent_at
                          ? new Date(item.sent_at).toLocaleString()
                          : ""}
                      </small>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={sendReply} className="form-stack">
                <textarea
                  rows="3"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Write your message..."
                  required
                />

                <button type="submit" className="primary-btn">
                  Send Message
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
