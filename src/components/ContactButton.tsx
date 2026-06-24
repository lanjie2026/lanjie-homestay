import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';

interface ContactButtonProps {
  className?: string;
}

const roomData: Record<string, string> = {
  '亲子': '我们有一层亲子大床房（¥499/晚，流川枫11号主题）和二层亲子大床房（八一队12号、湖人队24号，¥599/晚），均配1.8m×2.2m大床，最多可住3人。',
  '双床': '我们有一层双床特价房（¥469/晚，三井14号）和二层双床特价房（¥469/晚，凯尔特人34号），均配1.2m×2m双床。',
  '标间': '二层标间有公牛队23号（¥599/晚，1.2m×2m床）和勇士队30号（¥599/晚，1.35m×2.2m床），最多2人。',
  '价格': '价格区间¥469-¥599/晚。亲子大床房¥499-¥599，双床特价房¥469，标间¥599。',
  '预订': '您可以通过页面底部的预订表单提交预订信息，或直接致电 13121578060。',
  '地址': '地址：北京市延庆区古城村界碑石区15号院。',
  '设施': '我们拥有独立篮球室、电竞区、负一层活动室（台球/健身/麻将）、庭院烧烤、KTV/会议室、中西餐厅六大核心优势。',
  '夏令营': '我们有暑假篮球特训营（7-8月，7天6晚，¥6,800/人）和寒假篮球集训营（1-2月，5天4晚，¥4,800/人），适合8-18岁青少年。',
  '篮球': '60m²独立篮球室，层高6米，标准篮球架、防滑地板，全天候照明，可容纳6-8人。',
};

function getAIResponse(msg: string): string {
  const lower = msg.toLowerCase();
  for (const [key, reply] of Object.entries(roomData)) {
    if (lower.includes(key)) return reply;
  }
  return '感谢您的咨询！我是篮界民宿智能客服，可以帮您了解：\n• 客房类型与价格\n• 预订方式\n• 设施介绍\n• 夏令营信息\n• 地址位置\n\n请告诉我您想了解什么？或直接致电 13121578060。';
}

export default function ContactButton({ className = '' }: ContactButtonProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: '您好！我是篮界民宿智能客服 🏀\n有什么可以帮您的？' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'ai', text: getAIResponse(userMsg) }]);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`relative inline-block rounded-full font-medium uppercase tracking-widest text-white
          px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4
          text-xs sm:text-sm md:text-base
          ${className}`}
        style={{
          background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
          boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
          outline: '2px solid white',
          outlineOffset: '-3px',
        }}
      >
        预约咨询
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-[#1a1a1a] rounded-[40px] w-full max-w-md h-[600px] max-h-[85vh] mx-4 border border-[#D7E2EA]/20 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#D7E2EA]/10">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-orange-400" />
                <span className="text-[#D7E2EA] font-semibold">篮界智能客服</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-[#D7E2EA]/40 hover:text-[#D7E2EA] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                        : 'bg-[#D7E2EA]/10 text-[#D7E2EA]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 border-t border-[#D7E2EA]/10">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入您的问题..."
                className="flex-1 bg-[#D7E2EA]/5 rounded-full px-4 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center disabled:opacity-30 transition-opacity"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}