import { useState } from "react";
import { useWebSocket } from "../hooks/useWebSocket";

export const WebSocketChat = () => {
  const [value, setValue] = useState("");
  const [username, setUsername] = useState("");

  const { messages, connected, connect, sendMessage } = useWebSocket();

  const handleConnect = () => {
    if (username.trim()) {
      connect(username);
    }
  };

  const handleSendMessage = () => {
    if (value.trim()) {
      sendMessage(username, value);
      setValue("");
    }
  };

  if (!connected) {
    return (
      <div className="center">
        <div className="form">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Enter your name"
          />
          <button onClick={handleConnect}>Enter</button>
        </div>
      </div>
    );
  }

  return (
    <div className="center">
      <div>
        <div className="form">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            type="text"
          />
          <button onClick={handleSendMessage}>Send</button>
        </div>
        <div className="messages">
          {messages.map((mess) => (
            <div key={mess.id}>
              {mess.event === "connection" ? (
                <div className="connection_message">
                  User {mess.username} connected
                </div>
              ) : (
                <div className="message">
                  {mess.username}. {mess.message}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
