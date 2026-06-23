import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import InternalGuideService from "../services/InternalGuideService";

const Collaborate = () => {
  const { projectId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    if (!projectId) return;
    InternalGuideService.getCollaboration(projectId)
      .then((res) => setMessages(res.data))
      .catch((err) => console.error("Error fetching collaboration messages", err));
  }, [projectId]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    InternalGuideService.addCollaboration(projectId, newMessage)
      .then((res) => {
        setMessages([...messages, res.data]);
        setNewMessage("");
      })
      .catch((err) => {
        console.error("Error sending message", err);
        alert("Failed to send message");
      });
  };

  return (
    <div className="collaborate">
      <Sidebar />
      <div className="collaborate-content">
        <Header title={`Collaboration — Project #${projectId}`} />

        <div className="collab-thread">
          {messages.length === 0 ? (
            <p>No messages yet.</p>
          ) : (
            messages.map((m) => (
              <div key={m.feedbackId} className="collab-message">
                <strong>{m.createdBy}</strong> (
                {new Date(m.createdAt).toLocaleString()}):
                <p>{m.feedbackText}</p>
              </div>
            ))
          )}
        </div>

        <div className="collab-input">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Collaborate;
