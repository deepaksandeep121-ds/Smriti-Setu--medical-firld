import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  RefreshCw, 
  Mic, 
  MicOff, 
  MessageSquareHeart
} from 'lucide-react';
import { UserProfile } from '../types';
import { speechService } from '../utils/speech';

interface ReminiscenceAIChatProps {
  user: UserProfile | null;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const ReminiscenceAIChat: React.FC<ReminiscenceAIChatProps> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome_1',
      sender: 'ai',
      text: `Hello ${user?.name || 'friend'}! I am Smriti Sathi, your affectionate companion. It brings me immense joy to sit and talk with you. How was your morning tea today? Shall we reminisce about the beautiful green tea hills, festivals, or family memories?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>([
    "Tell me about Bihu songs and Dhol beats in the village",
    "What was the fragrance of morning rain in the tea gardens?",
    "Tell me about family gatherings during harvest season",
    "Remind me of the pleasant cool breezes in the hills"
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/reminiscence-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          elderName: user?.name || 'Elder',
          patientState: user?.state || 'Assam',
        })
      });

      const data = await response.json();
      const aiReply = data.reply || "Greetings! You are safe and surrounded by love. Let us share another happy memory together.";

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      if (data.suggestedPrompts && Array.isArray(data.suggestedPrompts)) {
        setSuggestedPrompts(data.suggestedPrompts);
      }

      // Auto-speak response for elderly comfort
      setSpeakingMsgId(aiMsg.id);
      speechService.speak(aiReply, () => {
        setSpeakingMsgId(null);
      });
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: "Greetings! It is always a pleasure to hear from you. Everything is calm and safe around you. Would you like to talk about the grand Brahmaputra river?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleSpeak = (msg: ChatMessage) => {
    if (speakingMsgId === msg.id) {
      speechService.stop();
      setSpeakingMsgId(null);
    } else {
      setSpeakingMsgId(msg.id);
      speechService.speak(msg.text, () => {
        setSpeakingMsgId(null);
      });
    }
  };

  const handleSimulateVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      handleSendMessage("I was remembering the morning river fog and the taste of hot pitha.");
    } else {
      setIsRecording(true);
      speechService.speak("Listening to your voice. Please speak comfortably...");
      setTimeout(() => {
        setIsRecording(false);
        handleSendMessage("I was remembering the morning river fog and the taste of hot pitha.");
      }, 3500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-4">
      {/* Header Bar (Frosted Glass) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-5 text-white shadow-2xl flex items-center justify-between border border-white/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center shadow backdrop-blur-md">
            <MessageSquareHeart className="w-6 h-6 text-teal-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold font-serif text-white">Smriti Sathi</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[11px] font-bold backdrop-blur-md">
                Online & Listening
              </span>
            </div>
            <p className="text-xs text-teal-100">
              Gentle, empathetic companion for reminiscence & emotional warmth
            </p>
          </div>
        </div>
      </div>

      {/* Chat Messages Box (Frosted Glass Panel) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl p-4 sm:p-6 flex flex-col h-[520px] text-white">
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg) => {
            const isAi = msg.sender === 'ai';
            const isSpeakingThis = speakingMsgId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
              >
                {isAi && (
                  <div className="w-9 h-9 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-teal-200 flex items-center justify-center shrink-0 shadow-sm font-bold text-xs backdrop-blur-md">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4.5 space-y-2 shadow-lg backdrop-blur-md ${
                    isAi
                      ? 'bg-white/10 border border-white/15 text-slate-100 rounded-tl-sm'
                      : 'bg-teal-600/80 border border-teal-400/40 text-white rounded-tr-sm'
                  }`}
                >
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap font-sans">
                    {msg.text}
                  </p>
                  <div className="flex items-center justify-between text-[11px] opacity-75 pt-1 text-slate-300">
                    <span>{msg.timestamp}</span>
                    {isAi && (
                      <button
                        type="button"
                        onClick={() => handleToggleSpeak(msg)}
                        className="p-1 rounded-lg hover:bg-white/10 text-teal-300 transition flex items-center gap-1 font-semibold"
                        title="Read message aloud"
                      >
                        {isSpeakingThis ? <VolumeX className="w-3.5 h-3.5 text-amber-300" /> : <Volume2 className="w-3.5 h-3.5 text-teal-300" />}
                        <span>{isSpeakingThis ? 'Pause' : 'Listen'}</span>
                      </button>
                    )}
                  </div>
                </div>
                {!isAi && (
                  <div className="w-9 h-9 rounded-2xl bg-white/15 border border-white/20 text-white flex items-center justify-center shrink-0 font-bold text-xs backdrop-blur-md">
                    {user?.name?.[0] || 'U'}
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-teal-200 flex items-center justify-center text-xs font-bold shrink-0 backdrop-blur-md">
                AI
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/15 text-teal-200 text-xs font-medium flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-teal-300" />
                <span>Smriti Sathi is listening with affection...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Memory Prompts */}
        <div className="pt-3 pb-2 border-t border-white/10">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Reminiscence Topic Ideas</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.slice(0, 3).map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-teal-500/30 text-slate-200 hover:text-white text-xs font-medium border border-white/15 hover:border-teal-400/40 transition text-left backdrop-blur-md"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="pt-2 flex items-center gap-2">
          {/* Voice Input Button */}
          <button
            type="button"
            id="voice-mic-chat-btn"
            onClick={handleSimulateVoiceInput}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition shadow-lg shrink-0 border ${
              isRecording ? 'bg-red-600 text-white animate-pulse border-red-400' : 'bg-white/10 text-teal-300 hover:bg-white/20 border-white/20 backdrop-blur-md'
            }`}
            title="Speak your memory with microphone"
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            id="reminiscence-chat-input"
            type="text"
            placeholder="Type or speak a warm memory (e.g. Tell me about Bihu or Assam tea...)"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            className="flex-1 px-4 py-3 rounded-2xl border border-white/20 bg-white/10 text-white text-sm focus:ring-2 focus:ring-teal-400 focus:bg-slate-900/80 outline-none placeholder:text-slate-400 backdrop-blur-md"
          />

          <button
            id="send-chat-msg-btn"
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isLoading}
            className="w-12 h-12 rounded-2xl bg-teal-600 hover:bg-teal-500 disabled:bg-slate-700 disabled:text-slate-400 text-white flex items-center justify-center shadow-lg border border-teal-400/40 transition shrink-0 backdrop-blur-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
