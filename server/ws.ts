import ws, { WebSocket, WebSocketServer } from 'ws';
import { Message } from './types';

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 8181;

const wss = new WebSocketServer(
  {
    port: PORT,
  },
  () => console.log(`Server started on port ${PORT}`)
);

wss.on('connection', (ws: WebSocket) => {
  console.log('New client connected');

  ws.on('message', (data: ws.RawData) => {
    try {
      const message = JSON.parse(data.toString()) as Message;

      switch (message.event) {
        case 'message':
          broadcastMessage(message);
          break;
        case 'connection':
          broadcastMessage(message);
          break;
        default:
          console.log('Unknown event type');
      }
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

function broadcastMessage(message: Message): void {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  wss.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});