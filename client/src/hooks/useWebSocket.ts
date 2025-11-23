import { useState, useRef } from 'react';

type EventType = 'connection' | 'message';

interface Message {
  id: number;
  username: string;
  message?: string;
  event: EventType;
}

const HOST = "ws://localhost:8181"

export const useWebSocket = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [connected, setConnected] = useState(false);
  const socket = useRef<WebSocket | null>(null);

  const connect = (username: string) => {
    socket.current = new WebSocket(HOST);

    socket.current.onopen = () => {
      setConnected(true);
      const message = {
        event: "connection",
        username,
        id: Date.now(),
      };
      socket.current?.send(JSON.stringify(message));
    };

    socket.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      setMessages((prev) => [message, ...prev]);
    };

    socket.current.onclose = () => {
      console.log('Socket closed');
      setConnected(false);
    };

    socket.current.onerror = () => {
      console.log('Socket error occurred');
    };
  };

  const sendMessage = (username: string, messageText: string) => {
    const message = {
      username,
      message: messageText,
      id: Date.now(),
      event: "message",
    };
    socket.current?.send(JSON.stringify(message));
  };

  const disconnect = () => {
    socket.current?.close();
  };

  return {
    messages,
    connected,
    connect,
    sendMessage,
    disconnect,
  };
};