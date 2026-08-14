import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from '../context/RouterContext';
import { 
  MessageCircle, 
  ArrowUp, 
  Send, 
  CheckCircle2, 
  GripVertical, 
  ExternalLink, 
  X, 
  Mic, 
  Bot, 
  Sparkles, 
  Loader2, 
  User, 
  PhoneCall, 
  ArrowRight,
  RefreshCw
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  suggestTransfer?: boolean;
  timestamp: string;
}

function useDraggableWidget(defaultLeftPx: number, defaultTopPx: number) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ startX: number; startY: number; initX: number; initY: number }>({
    startX: 0,
    startY: 0,
    initX: 0,
    initY: 0,
  });

  useEffect(() => {
    if (!pos && typeof window !== 'undefined') {
      setPos({ x: defaultLeftPx, y: defaultTopPx });
    }
  }, [defaultLeftPx, defaultTopPx, pos]);

  const handleStartDrag = (clientX: number, clientY: number) => {
    setIsDragging(true);
    const currentX = pos?.x ?? defaultLeftPx;
    const currentY = pos?.y ?? defaultTopPx;
    dragStartRef.current = {
      startX: clientX,
      startY: clientY,
      initX: currentX,
      initY: currentY,
    };
  };

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (!isDragging) return;
      const dx = clientX - dragStartRef.current.startX;
      const dy = clientY - dragStartRef.current.startY;

      let newX = dragStartRef.current.initX + dx;
      let newY = dragStartRef.current.initY + dy;

      const padding = 12;
      newX = Math.max(padding, Math.min(window.innerWidth - 180, newX));
      newY = Math.max(padding, Math.min(window.innerHeight - 80, newY));

      setPos({ x: newX, y: newY });
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    const onEndDrag = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEndDrag);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onEndDrag);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEndDrag);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEndDrag);
    };
  }, [isDragging]);

  return {
    pos,
    isDragging,
    handleMouseDown: (e: React.MouseEvent) => handleStartDrag(e.clientX, e.clientY),
    handleTouchStart: (e: React.TouchEvent) => e.touches.length === 1 && handleStartDrag(e.touches[0].clientX, e.touches[0].clientY),
  };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'ai',
    text: "Hello! 👋 I'm Whizway AI Assistant, attending to visitors first for WhizwayDigit.\n\nI can answer questions about our 95+ PageSpeed guarantee, Shopify & React builds, pricing, or timeline. How can I help you today?",
    suggestTransfer: true,
    timestamp: 'Just now',
  },
];

function formatCleanChatText(text: string): string {
  if (!text) return '';
  // Strip all raw markdown asterisks (***, **, *) completely so raw asterisks never show
  return text.replace(/\*{1,3}/g, '');
}

export default function WhatsAppButton() {
  const { navigate } = useRouter();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showQuickChat, setShowQuickChat] = useState(false);
  
  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Voice dictation state
  const [isListeningChat, setIsListeningChat] = useState(false);
  const [micErrorMsg, setMicErrorMsg] = useState<string | null>(null);
  const chatRecognitionRef = useRef<any>(null);
  const chatMediaStreamRef = useRef<MediaStream | null>(null);
  const chatMediaRecorderRef = useRef<MediaRecorder | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Independent draggable widgets for Fiverr & Upwork
  const fiverrWidget = useDraggableWidget(20, 220);
  const upworkWidget = useDraggableWidget(20, 275);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (showQuickChat) {
      scrollToBottom();
    }
  }, [messages, showQuickChat, isAiThinking]);

  const toggleChatVoice = async () => {
    setMicErrorMsg(null);

    // If currently listening, stop cleanly
    if (isListeningChat) {
      if (chatRecognitionRef.current) {
        try {
          chatRecognitionRef.current.stop();
        } catch (e) {}
      }
      if (chatMediaRecorderRef.current && chatMediaRecorderRef.current.state === 'recording') {
        try {
          chatMediaRecorderRef.current.stop();
        } catch (e) {}
      }
      if (chatMediaStreamRef.current) {
        chatMediaStreamRef.current.getTracks().forEach((track) => track.stop());
        chatMediaStreamRef.current = null;
      }
      setIsListeningChat(false);
      return;
    }

    // Step 1: Explicitly request microphone stream from device browser
    let stream: MediaStream | null = null;
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chatMediaStreamRef.current = stream;
      }
    } catch (err: any) {
      console.warn('getUserMedia mic request:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setMicErrorMsg(
          'Microphone permission was blocked. Please allow microphone access in your browser settings to dictate by voice.'
        );
        return;
      }
    }

    // Step 2: Initialize Speech Recognition if supported, or fallback to MediaRecorder
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      if (stream) {
        try {
          const mediaRecorder = new MediaRecorder(stream);
          chatMediaRecorderRef.current = mediaRecorder;
          let chunks: Blob[] = [];

          mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
          mediaRecorder.onstop = () => {
            const audioBlob = new Blob(chunks, { type: 'audio/webm' });
            if (audioBlob.size > 0) {
              setChatInput((prev) =>
                prev ? `${prev} [Voice Note Recorded]` : '[Voice Note Recorded]'
              );
            }
            if (chatMediaStreamRef.current) {
              chatMediaStreamRef.current.getTracks().forEach((track) => track.stop());
              chatMediaStreamRef.current = null;
            }
            setIsListeningChat(false);
          };

          mediaRecorder.start();
          setIsListeningChat(true);
          setMicErrorMsg(null);
          return;
        } catch (recorderErr) {
          console.warn('MediaRecorder error:', recorderErr);
        }
      }

      setMicErrorMsg(
        'Voice dictation is restricted on this browser. Tap "Transfer to WhatsApp" to send voice notes directly to Samson!'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListeningChat(true);
        setMicErrorMsg(null);
      };

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript;
          }
        }
        if (transcript.trim()) {
          setChatInput((prev) => (prev ? `${prev} ${transcript.trim()}`.trim() : transcript.trim()));
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition notice:', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setIsListeningChat(false);
          if (chatMediaStreamRef.current) {
            chatMediaStreamRef.current.getTracks().forEach((track) => track.stop());
            chatMediaStreamRef.current = null;
          }
          setMicErrorMsg(
            'Microphone access restricted. Tap below to chat or send voice notes directly on WhatsApp!'
          );
        } else if (event.error === 'no-speech') {
          // Ignore no-speech so mic stays open for user rests/pauses!
        } else {
          setIsListeningChat(false);
          setMicErrorMsg('Voice listening paused. You can continue typing or transfer to WhatsApp.');
        }
      };

      recognition.onend = () => {
        // If still flagged as listening, auto-restart recognition so small pauses don't kill the session
        if (chatRecognitionRef.current && isListeningChat) {
          try {
            recognition.start();
            return;
          } catch (e) {}
        }
        setIsListeningChat(false);
        if (chatMediaStreamRef.current) {
          chatMediaStreamRef.current.getTracks().forEach((track) => track.stop());
          chatMediaStreamRef.current = null;
        }
      };

      chatRecognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error('Speech recognition launch error:', e);
      setIsListeningChat(false);
      if (chatMediaStreamRef.current) {
        chatMediaStreamRef.current.getTracks().forEach((track) => track.stop());
        chatMediaStreamRef.current = null;
      }
      setMicErrorMsg('Mic permission restricted. Transfer to WhatsApp to talk or send voice notes directly!');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppClick = () => {
    setShowQuickChat(!showQuickChat);
    setShowTooltip(false);
  };

  // Direct WhatsApp transfer function
  const handleTransferToWhatsApp = (userNote?: string) => {
    const lastUserQuery = userNote || messages.filter((m) => m.sender === 'user').pop()?.text || 'Project inquiry';
    const textSummary = `Hello Samson B, I'm reaching out from WhizwayDigit via the AI Assistant regarding my project: "${lastUserQuery}".`;
    const encoded = encodeURIComponent(textSummary);
    window.open(`https://wa.me/2348115288446?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || chatInput).trim();
    if (!query || isAiThinking) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setChatInput('');
    setIsAiThinking(true);

    try {
      const historyPayload = messages.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: historyPayload,
        }),
      });

      const data = await response.json();
      const aiReply = data.reply || "I've noted that! Tap the button below to transfer directly to Samson B on WhatsApp for exact pricing and custom setup.";

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: aiReply,
          suggestTransfer: data.suggestTransfer ?? true,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.warn('Chat API error fallback:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "Thanks for reaching out! I am transferring your request directly to Samson B. Click below to open Samson's WhatsApp inbox!",
          suggestTransfer: true,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleQuickPill = (pillText: string) => {
    if (pillText.includes('WhatsApp')) {
      handleTransferToWhatsApp('Direct WhatsApp connection');
    } else {
      handleSendMessage(pillText);
    }
  };

  return (
    <>
      {/* 1. SEPARATE MOVABLE FIVERR FLOATING CIRCULAR GLASS BUTTON */}
      {fiverrWidget.pos && (
        <div
          style={{ left: `${fiverrWidget.pos.x}px`, top: `${fiverrWidget.pos.y}px` }}
          className="fixed z-40 hidden sm:flex items-center gap-1 bg-transparent backdrop-blur-xs border border-slate-300/40 dark:border-white/20 hover:border-emerald-400 p-1 rounded-full shadow-md hover:shadow-xl transition-all select-none group"
        >
          <div
            onMouseDown={fiverrWidget.handleMouseDown}
            onTouchStart={fiverrWidget.handleTouchStart}
            className="p-1 text-slate-400 hover:text-white cursor-grab active:cursor-grabbing flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            title="Drag Fiverr button"
          >
            <GripVertical className="w-3 h-3" />
          </div>

          <a
            href="https://www.fiverr.com/whizwaydigit0?public_mode=true"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer font-extrabold text-xs tracking-tighter"
            title="Order on Fiverr (Verified Pro)"
          >
            fi
          </a>
        </div>
      )}

      {/* 2. SEPARATE MOVABLE UPWORK FLOATING CIRCULAR GLASS BUTTON */}
      {upworkWidget.pos && (
        <div
          style={{ left: `${upworkWidget.pos.x}px`, top: `${upworkWidget.pos.y}px` }}
          className="fixed z-40 hidden sm:flex items-center gap-1 bg-transparent backdrop-blur-xs border border-slate-300/40 dark:border-white/20 hover:border-emerald-400 p-1 rounded-full shadow-md hover:shadow-xl transition-all select-none group"
        >
          <div
            onMouseDown={upworkWidget.handleMouseDown}
            onTouchStart={upworkWidget.handleTouchStart}
            className="p-1 text-slate-400 hover:text-white cursor-grab active:cursor-grabbing flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            title="Drag Upwork button"
          >
            <GripVertical className="w-3 h-3" />
          </div>

          <a
            href="https://www.upwork.com/freelancers/~014763bef730442a8f?mp_source=share"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
            title="Hire on Upwork (Top Rated Plus)"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.396-2.131 1.764-2.822 3.123-2.822 1.256 0 2.203.882 2.203 2.535 0 1.637-.932 2.632-2.488 2.632zm0-7.318c-3.238 0-5.32 2.05-6.09 4.316-1.163-1.638-1.93-3.665-2.227-5.592H7.226v8.423c0 1.832-.86 2.871-2.316 2.871-1.455 0-2.316-1.039-2.316-2.871V4.564H0v8.423c0 3.513 2.261 5.45 5.038 5.45 2.776 0 5.038-1.937 5.038-5.45V11.23c.396 1.487 1.13 2.946 2.13 4.145l-1.614 7.625h3.023l1.194-5.637c1.171.815 2.53 1.282 4.024 1.282 3.238 0 5.167-2.179 5.167-5.485 0-3.305-1.929-5.322-5.439-5.322z" />
            </svg>
          </a>
        </div>
      )}

      {/* 3. FIXED CIRCULAR WHATSAPP CHATBOT WIDGET (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 select-none">
        
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 bg-slate-900/90 backdrop-blur-md border border-white/15 hover:border-brand-primary text-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Scroll back to top"
            title="Scroll Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-brand-primary" />
          </button>
        )}

        {/* AI Chatbot + WhatsApp Transfer Popup Window */}
        {showQuickChat && (
          <div className="bg-slate-950/98 backdrop-blur-2xl border border-white/20 p-4 rounded-3xl shadow-2xl w-[350px] sm:w-[380px] max-h-[580px] flex flex-col mb-1 animate-fade-in-up text-left">
            
            {/* Header: AI Assistant & Direct WhatsApp Transfer Button */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-primary to-cyan-500 border border-white/30 flex items-center justify-center text-white font-bold shadow-md">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950 absolute -bottom-0.5 -right-0.5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-display font-bold text-xs text-white">Whizway AI Concierge</h4>
                    <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold rounded-md border border-emerald-500/30">
                      Online
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium">Attending visitors • WhatsApp Transfer ready</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleTransferToWhatsApp()}
                  className="p-1.5 bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-400 hover:text-emerald-300 border border-emerald-500/40 rounded-xl transition-all text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  title="Direct Transfer to Samson B on WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </button>
                <button
                  onClick={() => setShowQuickChat(false)}
                  className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Prompt Pills */}
            <div className="flex items-center gap-1.5 py-2.5 overflow-x-auto no-scrollbar shrink-0 border-b border-white/5">
              <button
                onClick={() => handleQuickPill('Tell me about 95+ PageSpeed guarantee')}
                className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] text-slate-300 font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1"
              >
                <span>⚡ 95+ Speed</span>
              </button>
              <button
                onClick={() => handleQuickPill('How much for a Shopify store?')}
                className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] text-slate-300 font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1"
              >
                <span>🛍️ Shopify Build</span>
              </button>
              <button
                onClick={() => handleQuickPill('Custom React web app timeline')}
                className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] text-slate-300 font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1"
              >
                <span>⚛️ React App</span>
              </button>
              <button
                onClick={() => handleQuickPill('Connect directly on WhatsApp')}
                className="px-2.5 py-1 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 rounded-full text-[10px] text-emerald-300 font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1"
              >
                <MessageCircle className="w-3 h-3 text-emerald-400" />
                <span>WhatsApp Samson</span>
              </button>
            </div>

            {/* Chat Conversation Scroll Body */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-1.5 mb-1 px-1">
                    {msg.sender === 'ai' ? (
                      <>
                        <Bot className="w-3 h-3 text-cyan-400" />
                        <span className="text-[10px] font-bold text-cyan-400 font-mono">Whizway AI</span>
                      </>
                    ) : (
                      <>
                        <User className="w-3 h-3 text-emerald-400" />
                        <span className="text-[10px] font-bold text-emerald-400 font-mono">You</span>
                      </>
                    )}
                    <span className="text-[9px] text-slate-500">{msg.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-[88%] p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-tr-xs shadow-md font-medium'
                        : 'bg-slate-900 border border-white/10 text-slate-200 rounded-tl-xs shadow-md'
                    }`}
                  >
                    {formatCleanChatText(msg.text)}

                    {/* Transfer to WhatsApp Call-To-Action under AI responses */}
                    {msg.sender === 'ai' && msg.suggestTransfer && (
                      <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-col gap-1.5">
                        <button
                          onClick={() => handleTransferToWhatsApp()}
                          className="w-full py-1.5 px-3 bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-300 font-bold text-[11px] rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm group"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                          <span>Transfer to Samson B on WhatsApp</span>
                          <ArrowRight className="w-3 h-3 text-emerald-400" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* AI Thinking Indicator */}
              {isAiThinking && (
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-1.5 mb-1 px-1">
                    <Bot className="w-3 h-3 text-cyan-400 animate-spin" />
                    <span className="text-[10px] font-bold text-cyan-400 font-mono">Whizway AI thinking...</span>
                  </div>
                  <div className="bg-slate-900 border border-white/10 p-3 rounded-2xl rounded-tl-xs text-slate-400 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                    <span className="text-xs">Formulating answer & preparing WhatsApp transfer...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Inline mic notice or permission error */}
            {micErrorMsg && (
              <div className="p-2 bg-amber-500/15 border border-amber-500/30 rounded-xl text-[10px] text-amber-200 space-y-1 mb-2 shrink-0">
                <p>{micErrorMsg}</p>
                <button
                  onClick={() => handleTransferToWhatsApp()}
                  className="inline-flex items-center gap-1 text-emerald-400 font-bold hover:underline cursor-pointer"
                >
                  <MessageCircle className="w-3 h-3" />
                  Transfer to WhatsApp App directly →
                </button>
              </div>
            )}

            {/* Input & Controls Form */}
            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="space-y-2 pt-2 border-t border-white/10 shrink-0">
              <div className="relative flex items-center">
                <textarea
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Ask Whizway AI or describe your project..."
                  rows={2}
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl p-2.5 pr-20 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200 resize-none"
                />
                
                <div className="absolute right-2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={toggleChatVoice}
                    className={`p-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isListeningChat
                        ? 'bg-rose-600 text-white animate-pulse shadow-md'
                        : 'bg-white/5 hover:bg-white/15 text-slate-300'
                    }`}
                    title="Voice dictation input"
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || isAiThinking}
                    className="p-1.5 bg-gradient-to-r from-brand-primary to-cyan-500 text-white rounded-xl flex items-center justify-center hover:opacity-90 disabled:opacity-40 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Bottom Transfer Bar */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  AI Concierge First
                </span>
                <button
                  type="button"
                  onClick={() => handleTransferToWhatsApp()}
                  className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <MessageCircle className="w-3 h-3" />
                  Direct to Samson's WhatsApp →
                </button>
              </div>
            </form>

          </div>
        )}

        {/* Circular Premium WhatsApp Chatbot Trigger */}
        <div className="relative group flex items-center">
          {/* Tooltip Badge beside circle (only on cursor hover) */}
          {!showQuickChat && (
            <div 
              className="absolute right-full top-1/2 -translate-y-1/2 mr-3 bg-slate-950/95 border border-white/20 text-white text-[11px] font-bold py-2 px-3.5 rounded-full shadow-2xl whitespace-nowrap opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto flex items-center gap-2 cursor-pointer"
              onClick={handleWhatsAppClick}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AI Chatbot & WhatsApp Transfer</span>
            </div>
          )}

          <button
            onClick={handleWhatsAppClick}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 hover:from-emerald-500 hover:to-emerald-300 text-white flex items-center justify-center shadow-[0_10px_30px_rgba(16,185,129,0.4)] border-2 border-emerald-300/30 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer relative"
            aria-label="Chat with Whizway AI & Samson B on WhatsApp"
            title="Chat with Whizway AI & Samson B on WhatsApp"
          >
            <MessageCircle className="w-6 h-6 fill-white/20 stroke-[2.2]" />
            {/* Pulsing online badge */}
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950 absolute top-0 right-0 animate-pulse" />
          </button>
        </div>

      </div>
    </>
  );
}

