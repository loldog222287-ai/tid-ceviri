'use client'

import { useChat } from '@ai-sdk/react'
import { useState, useRef, useEffect, type FormEvent } from 'react'
import { DualResponse } from './DualResponse'

function getTextFromParts(parts: Array<{ type: string; text?: string }>): string {
  return parts
    .filter((p) => p.type === 'text' && p.text)
    .map((p) => p.text!)
    .join('')
}

export function ChatPanel() {
  const { messages, sendMessage, status, error } = useChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [inputValue, setInputValue] = useState('')
  const [showExamples, setShowExamples] = useState(true)

  const isLoading = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (messages.length > 0) setShowExamples(false)
  }, [messages])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return
    sendMessage({ text: inputValue })
    setInputValue('')
  }

  const handleExampleClick = (text: string) => {
    setInputValue(text)
  }

  const examples = [
    'Merhaba, nasilsin?',
    'Yarin toplantimiz var.',
    'Benim adim Ertan.',
    'Bu urun ne kadar?',
    'Tesekkur ederim, iyi gunler.',
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Mesajlar */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {showExamples && messages.length === 0 && (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🤟</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              TID Ceviriye Baslayin
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Bir cumle yazin, yapay zeka isaret dili karsiligini olusturur.
            </p>
            <div className="flex flex-wrap gap-2 justify-center max-w-md mx-auto">
              {examples.map((ex) => (
                <button
                  key={ex}
                  onClick={() => handleExampleClick(ex)}
                  className="text-xs bg-surface hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-full transition-colors border border-gray-200"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const text = getTextFromParts(msg.parts as Array<{ type: string; text?: string }>)
          return (
            <div
              key={msg.id}
              className={`animate-fade-in-up ${
                msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'
              }`}
            >
              {msg.role === 'user' ? (
                <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-br-md max-w-[80%]">
                  <p className="text-sm">{text}</p>
                </div>
              ) : (
                <div className="max-w-full w-full">
                  <DualResponse content={text} />
                </div>
              )}
            </div>
          )
        })}

        {isLoading && (
          <div className="flex justify-start animate-fade-in-up">
            <div className="bg-surface px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            Bir hata olustu. Lutfen tekrar deneyin.
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 p-4 bg-white">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Cevirmek istediginiz cumleyi yazin..."
            className="flex-1 bg-surface border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-accent hover:bg-accent-light disabled:bg-gray-300 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors disabled:cursor-not-allowed"
          >
            {isLoading ? '...' : 'Cevir'}
          </button>
        </form>
      </div>
    </div>
  )
}
