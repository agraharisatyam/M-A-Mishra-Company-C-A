import { useState } from 'react';
import { X, Bot, Send, AlertTriangle, Sparkles, Loader2 } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'assistant' | 'user';
  text: string;
}

const initialPrompts = [
  'What are the applicability criteria for Internal Audit?',
  'Explain GST GSTR-2B reconciliation requirements',
  'Startup incorporation & FEMA compliance overview',
];

function getFollowUpPrompts(query: string): string[] {
  const q = query.toLowerCase();
  if (q.includes('internal audit') || q.includes('audit') || q.includes('caro')) {
    return [
      'What is covered under CARO 2020 reporting?',
      'How does IFC / ICFR testing work?',
      'Difference between Statutory Audit and Internal Audit',
    ];
  }
  if (q.includes('gst') || q.includes('2b') || q.includes('tax')) {
    return [
      'How to respond to a GST DRC-01A or ASMT-10 notice?',
      'What are GSTR-9 and GSTR-9C thresholds?',
      'Explain Section 43B(h) MSME payment rules',
    ];
  }
  if (q.includes('startup') || q.includes('fema') || q.includes('incorporation')) {
    return [
      'What is the 30-day Form FC-GPR filing process?',
      'How are ESOPs and Startup Valuations structured?',
      'Key annual ROC filings on MCA V3 portal',
    ];
  }
  return [
    'Which audit or tax services suit a manufacturing firm?',
    'Overview of Ind AS 116 lease accounting',
    'How can I submit an Intelligent Enquiry?',
  ];
}

export default function AiAssistantModal({ isOpen, onClose }: AiAssistantModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hello! I am the M A Mishra & Co. AI Regulatory & Service Discovery Assistant. Ask me general questions about Taxation, GST, Audit, or Corporate Laws, or describe your business need to discover relevant services.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(initialPrompts);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: Message = { role: 'user', text: query };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      setSuggestions(getFollowUpPrompts(query));
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'I am temporarily unable to reach the AI service. Please try again or submit an Intelligent Enquiry for our Chartered Accountants.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/60 p-4 backdrop-blur-sm">
      <div className="flex h-[580px] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7EBF0] bg-[#172B45] px-5 py-4 text-[#FFFFFF]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#263445] text-[#B69A72]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                AI Regulatory &amp; Service Assistant
              </h3>
              <p className="text-[11px] text-[#E7EBF0]/80">
                Powered by Groq AI • Taxation • GST • Audit • Corporate Laws
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#E7EBF0] hover:bg-[#263445] hover:text-[#FFFFFF] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Disclaimer */}
        <div className="flex items-center gap-2 border-b border-[#7B3038]/20 bg-[#7B3038]/10 px-4 py-2 text-[11px] text-[#7B3038]">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#7B3038]" />
          <span>
            AI-generated responses are for general informational purposes only and do not constitute
            formal professional or legal advice.
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-[#F4F5F7] p-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#172B45] text-[#FFFFFF] font-medium'
                    : 'border border-[#E7EBF0] bg-[#FFFFFF] text-[#263445] shadow-xs'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] px-4 py-2.5 text-xs text-[#64748B] shadow-xs">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B69A72]" />
                Analyzing regulatory context...
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="flex flex-wrap gap-1.5 border-t border-[#E7EBF0] bg-[#FFFFFF] px-4 py-2.5">
          {suggestions.map((p) => (
            <button
              key={p}
              onClick={() => handleSend(p)}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-full border border-[#E7EBF0] bg-[#F4F5F7] px-2.5 py-1 text-[11px] text-[#263445] hover:border-[#B69A72] hover:text-[#172B45] disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="h-3 w-3 text-[#B69A72]" />
              {p}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2 border-t border-[#E7EBF0] bg-[#FFFFFF] p-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="Ask about GST, Income Tax, Audit, or Corporate Law..."
            className="flex-1 rounded-xl border border-[#E7EBF0] bg-[#F4F5F7] px-4 py-2.5 text-sm text-[#263445] placeholder-[#64748B] focus:border-[#172B45] focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B45] text-[#FFFFFF] transition hover:bg-[#263445] disabled:opacity-50 cursor-pointer"
          >
            <Send className="h-4 w-4 text-[#B69A72]" />
          </button>
        </form>
      </div>
    </div>
  );
}
