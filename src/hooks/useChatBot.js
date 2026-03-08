import { useState, useRef, useCallback } from 'react'
import * as webllm from '@mlc-ai/web-llm'
import { PORTFOLIO_KNOWLEDGE } from '../data/portfolioKnowledge'

// Change this to any model ID from:
// https://github.com/mlc-ai/web-llm/blob/main/src/config.ts
const MODEL_ID = 'Llama-3.2-1B-Instruct-q4f16_1-MLC'

export function useChatBot() {
  const [status, setStatus] = useState('idle')
  // idle | loading | ready | thinking | error
  const [loadProgress, setLoadProgress] = useState(0)
  const [messages, setMessages] = useState([])
  const engineRef = useRef(null)

  // Call this when the chat widget first opens
  const initialize = useCallback(async () => {
    if (engineRef.current || status === 'loading') return

    setStatus('loading')
    try {
      engineRef.current = await webllm.CreateMLCEngine(MODEL_ID, {
        initProgressCallback: ({ progress, text }) => {
          setLoadProgress(Math.round(progress * 100))
        },
      })
      setStatus('ready')
    } catch (err) {
      console.error('WebLLM failed to load:', err)
      setStatus('error')
    }
  }, [status])

  const sendMessage = useCallback(async (userText) => {
    if (!engineRef.current || status !== 'ready') return

    // Add user message immediately
    const userMsg = { role: 'user', content: userText, id: Date.now() }
    setMessages(prev => [...prev, userMsg])
    setStatus('thinking')

    // Build messages array for the model
    const history = [
      { role: 'system', content: PORTFOLIO_KNOWLEDGE },
      ...messages.map(m => ({ role: m.role, content: m.content })),
      { role: 'user', content: userText },
    ]

    // Stream response token-by-token
    const botMsgId = Date.now() + 1
    setMessages(prev => [...prev, { role: 'assistant', content: '', id: botMsgId }])

    const stream = await engineRef.current.chat.completions.create({
      messages: history,
      stream: true,
      temperature: 0.6,
      max_tokens: 300,
    })

    let fullText = ''
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content || ''
      fullText += delta
      setMessages(prev =>
        prev.map(m => m.id === botMsgId ? { ...m, content: fullText } : m)
      )
    }

    setStatus('ready')
  }, [status, messages])

  return { status, loadProgress, messages, initialize, sendMessage }
}