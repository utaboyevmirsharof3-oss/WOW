// AI Agent Types and Definitions

export interface AIAgent {
  id: string;
  name: string;
  category: AgentCategory;
  description: string;
  capabilities: string[];
  expertise: string[];
  languages: string[];
  icon: string;
  color: string;
  model: 'gpt-4' | 'claude-3-opus' | 'gemini-pro' | 'custom';
  prompt: string;
  examples: AgentExample[];
}

export interface AgentExample {
  input: string;
  output: string;
}

export type AgentCategory = 
  | 'mathematics'
  | 'science'
  | 'programming'
  | 'languages'
  | 'arts'
  | 'business'
  | 'health'
  | 'engineering'
  | 'social-sciences'
  | 'test-prep'
  | 'career'
  | 'research';

export interface AgentResponse {
  agent: AIAgent;
  response: string;
  confidence: number;
  sources?: string[];
  followUpQuestions?: string[];
  timestamp: Date;
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
  agentId?: string;
  timestamp: Date;
  audioUrl?: string;
}

export interface LearningSession {
  id: string;
  userId?: string;
  topic: string;
  agents: string[];
  messages: ConversationMessage[];
  startTime: Date;
  endTime?: Date;
  progress: number;
  insights: string[];
}
