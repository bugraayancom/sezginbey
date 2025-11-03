'use client'

import { useState, useRef, useEffect } from 'react'
import ChatMessage from '@/components/ChatMessage'
import TypingIndicator from '@/components/TypingIndicator'

export default function Home() {
  const [messages, setMessages] = useState<Array<{ text: string; type: 'user' | 'bot' }>>([
    {
      text: 'Selam, ben Sezgin Bey. Sor bakalım ne kadar aptalca bir soru soracaksın... Beni şaşırt, eğer yapabilirsen tabii.',
      type: 'bot',
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = async () => {
    const soru = inputValue.trim()

    if (!soru) return

    // Kullanıcı mesajını ekle
    setMessages((prev) => [...prev, { text: soru, type: 'user' }])
    setInputValue('')

    // Yazıyor göster
    setIsTyping(true)

    try {
      // API'ye istek gönder
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: soru }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Bir hata oluştu')
      }

      // Cevabı ekle
      setIsTyping(false)
      setMessages((prev) => [...prev, { text: data.reply, type: 'bot' }])

    } catch (error: any) {
      console.error('Chat error:', error)
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          text: error.message || 'Bir hata oluştu. Ama muhtemelen senin hatandır...',
          type: 'bot'
        },
      ])
    }

    // Input'a focus
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <main className="min-h-screen bg-[#0b141a] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-[90vh] max-h-[700px] bg-[#0b141a] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header - WhatsApp Style */}
        <div className="bg-[#202c33] text-white px-4 py-3 flex items-center gap-3">
          <img
            src="/kilcik-avatar.jpg"
            alt="Sezgin Bey"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <h1 className="text-lg font-semibold">Sezgin Bey</h1>
            <p className="text-xs text-[#8696a0]">çevrimiçi</p>
          </div>
        </div>

        {/* Chat Container - WhatsApp Style */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0b141a]"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h100v100H0z\' fill=\'%230b141a\'/%3E%3Cpath d=\'M20 20l5 5-5 5zm30 0l5 5-5 5z\' fill=\'%23182229\' opacity=\'0.05\'/%3E%3C/svg%3E")',
          }}
        >
          {messages.map((message, index) => (
            <ChatMessage key={index} text={message.text} type={message.type} />
          ))}
          {isTyping && <TypingIndicator />}
        </div>

        {/* Input Container - WhatsApp Style */}
        <div className="p-3 bg-[#202c33] flex gap-2 items-center">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Bir mesaj yazın"
            className="flex-1 px-4 py-2.5 bg-[#2a3942] rounded-lg outline-none focus:outline-none transition-colors text-[#e9edef] placeholder-[#8696a0]"
            autoComplete="off"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="p-2.5 bg-[#00a884] hover:bg-[#06cf9c] text-white rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[#2a3942]"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    </main>
  )
}
