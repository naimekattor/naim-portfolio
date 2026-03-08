import { useState, useRef, useEffect } from 'react'
import { useChatBot } from '../hooks/useChatBot'
import { SUGGESTED_QUESTIONS } from '../data/portfolioKnowledge'

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const { status, loadProgress, messages, initialize, sendMessage } = useChatBot()

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Initialize model when chat opens
  useEffect(() => {
    if (open && status === 'idle') initialize()
  }, [open])

  const handleSend = () => {
    if (!input.trim() || status !== 'ready') return
    sendMessage(input.trim())
    setInput('')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <>
      {/* CHAT WINDOW */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96
          bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl
          flex flex-col overflow-hidden"
          style={{ height: '480px' }}>

          {/* Header */}
          <div className="bg-gradient-to-r from-violet-600 to-violet-800
            px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
              <span className="text-white font-semibold text-sm">Ask me anything</span>
            </div>
            <button onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white text-xl leading-none">×</button>
          </div>

          {/* Loading bar */}
          {status === 'loading' && (
            <div className="px-4 py-3 bg-zinc-800">
              <p className="text-zinc-400 text-xs mb-2">
                Loading AI model... {loadProgress}%
              </p>
              <div className="h-1 bg-zinc-700 rounded-full overflow-hidden">
                <div className="h-full bg-violet-500 transition-all duration-300"
                  style={{ width: `${loadProgress}%` }}/>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

            {/* Welcome message */}
            {messages.length === 0 && status !== 'loading' && (
              <div>
                <div className="bg-zinc-800 rounded-2xl rounded-tl-none px-4 py-3 text-sm
                  text-zinc-200 max-w-[85%]">
                  👋 Hi! I can answer questions about services, tech stack, pricing, and more.
                </div>
                {/* Quick-reply buttons */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button key={q}
                      onClick={() => sendMessage(q)}
                      disabled={status !== 'ready'}
                      className="text-xs px-3 py-1.5 rounded-full
                        border border-zinc-600 text-zinc-400
                        hover:border-violet-500 hover:text-violet-400
                        disabled:opacity-40 transition-colors">
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message list */}
            {messages.map((msg) => (
              <div key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-2xl px-4 py-2.5 text-sm max-w-[85%]
                  leading-relaxed whitespace-pre-wrap
                  ${msg.role === 'user'
                    ? 'bg-violet-600 text-white rounded-tr-none'
                    : 'bg-zinc-800 text-zinc-200 rounded-tl-none'
                  }`}>
                  {msg.content || (
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce"/>
                      <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.1s]"/>
                      <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]"/>
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef}/>
          </div>

          {/* Input area */}
          <div className="border-t border-zinc-700 px-3 py-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type a question..."
              disabled={status !== 'ready'}
              className="flex-1 bg-zinc-800 text-sm text-zinc-200
                placeholder:text-zinc-500 rounded-xl px-4 py-2.5
                border border-zinc-700 focus:border-violet-500
                focus:outline-none disabled:opacity-50 transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || status !== 'ready'}
              className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40
                text-white rounded-xl px-4 text-sm font-medium
                transition-colors disabled:cursor-not-allowed">
              Send
            </button>
          </div>
        </div>
      )}

      {/* FLOATING BUTTON */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14
          bg-gradient-to-br from-violet-600 to-violet-800
          rounded-full shadow-lg shadow-violet-900/50
          flex items-center justify-center text-2xl
          hover:scale-110 transition-transform">
        {open ? '✕' : '💬'}
      </button>
    </>
  )
}