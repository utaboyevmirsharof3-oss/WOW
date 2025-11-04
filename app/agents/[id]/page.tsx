'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { getAgentById } from '@/lib/agents/agent-definitions';
import { aiService } from '@/lib/ai/ai-service';
import { speechService } from '@/lib/voice/speech-service';
import { Send, Mic, MicOff, Volume2, VolumeX, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AgentDetailPage() {
  const params = useParams();
  const agentId = params.id as string;
  const agent = getAgentById(agentId);

  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (agent) {
      setMessages([
        {
          role: 'agent',
          content: `Hello! I'm ${agent.name}. I specialize in ${agent.expertise.join(', ')}. How can I help you learn today?`,
          timestamp: new Date(),
        },
      ]);
    }
  }, [agent]);

  const handleSendMessage = async () => {
    if (!input.trim() || !agent) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      }));

      const response = await aiService.query(
        agent,
        input,
        conversationHistory,
        selectedLanguage
      );

      const agentMessage = {
        role: 'agent',
        content: response.response,
        confidence: response.confidence,
        sources: response.sources,
        followUpQuestions: response.followUpQuestions,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);

      // Auto-speak response if voice is enabled
      const voiceMode = localStorage.getItem('voiceMode') === 'true';
      if (voiceMode && !isSpeaking) {
        handleSpeak(response.response);
      }
    } catch (error) {
      console.error('Error getting response:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'agent',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      speechService.startListening(
        (text, isFinal) => {
          setInput(text);
          if (isFinal) {
            setIsListening(false);
            // Auto-send after voice input
            setTimeout(() => handleSendMessage(), 500);
          }
        },
        (error) => {
          console.error('Speech recognition error:', error);
          setIsListening(false);
        },
        selectedLanguage
      );
    }
  };

  const handleSpeak = async (text: string) => {
    if (isSpeaking) {
      speechService.stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      try {
        await speechService.speak(text, selectedLanguage);
      } catch (error) {
        console.error('Speech synthesis error:', error);
      } finally {
        setIsSpeaking(false);
      }
    }
  };

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Agent Not Found</h1>
          <Link href="/agents" className="text-blue-600 hover:underline">
            Back to Agents
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />

      <main className="pt-20 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back button */}
          <Link
            href="/agents"
            className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to All Agents
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Agent info sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                <div
                  className="w-20 h-20 rounded-xl flex items-center justify-center text-4xl mb-4"
                  style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
                >
                  {agent.icon}
                </div>

                <h1 className="text-2xl font-bold mb-2">{agent.name}</h1>
                <p className="text-gray-600 text-sm mb-4">{agent.description}</p>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 mb-2">EXPERTISE</p>
                  <div className="flex flex-wrap gap-2">
                    {agent.expertise.map((exp, idx) => (
                      <span key={idx} className="text-xs px-3 py-1 bg-gray-100 rounded-full">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 mb-2">CAPABILITIES</p>
                  <ul className="space-y-1">
                    {agent.capabilities.map((cap, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2">✓</span>
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 mb-2">SUPPORTED LANGUAGES</p>
                  <div className="flex flex-wrap gap-1">
                    {agent.languages.slice(0, 8).map((lang, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Powered by</span>
                    <span className="font-semibold">{agent.model}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat interface */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg flex flex-col" style={{ height: 'calc(100vh - 200px)' }}>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message, idx) => (
                    <div
                      key={idx}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-4 ${
                          message.role === 'user'
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <div className="whitespace-pre-wrap">{message.content}</div>
                        
                        {message.role === 'agent' && message.followUpQuestions && (
                          <div className="mt-4 pt-4 border-t border-gray-300">
                            <p className="text-xs font-semibold mb-2">Suggested questions:</p>
                            {message.followUpQuestions.map((question: string, qIdx: number) => (
                              <button
                                key={qIdx}
                                onClick={() => setInput(question)}
                                className="block w-full text-left text-sm p-2 mb-1 rounded hover:bg-gray-200 transition-colors"
                              >
                                • {question}
                              </button>
                            ))}
                          </div>
                        )}

                        {message.role === 'agent' && !isSpeaking && (
                          <button
                            onClick={() => handleSpeak(message.content)}
                            className="mt-2 text-xs flex items-center space-x-1 hover:underline"
                          >
                            <Volume2 size={14} />
                            <span>Read aloud</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg p-4">
                        <Loader2 className="animate-spin" size={20} />
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Input area */}
                <div className="border-t p-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleVoiceInput}
                      className={`p-3 rounded-lg transition-all ${
                        isListening
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      title={isListening ? 'Stop listening' : 'Start voice input'}
                    >
                      {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>

                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder={isListening ? 'Listening...' : 'Ask a question...'}
                      className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                      disabled={isListening}
                    />

                    <button
                      onClick={handleSendMessage}
                      disabled={!input.trim() || isLoading}
                      className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={20} />
                    </button>
                  </div>

                  {isListening && (
                    <p className="text-sm text-gray-600 mt-2 text-center">
                      🎤 Listening... Speak clearly and I'll transcribe your question
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
