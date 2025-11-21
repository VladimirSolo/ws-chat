export interface BaseMessage {
  event: 'message' | 'connection';
}

export interface ChatMessage extends BaseMessage {
  event: 'message';
  content: string;
  user?: string;
  timestamp?: number;
}

export interface ConnectionMessage extends BaseMessage {
  event: 'connection';
  user?: string;
}

export type Message = ChatMessage | ConnectionMessage;
