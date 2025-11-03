interface ChatMessageProps {
  text: string
  type: 'user' | 'bot'
}

export default function ChatMessage({ text, type }: ChatMessageProps) {
  return (
    <div className={`flex ${type === 'user' ? 'justify-end' : 'justify-start items-start gap-2'} animate-slideIn`}>
      {type === 'bot' && (
        <img
          src="/kilcik-avatar.jpg"
          alt="Sezgin Bey"
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />
      )}
      <div
        className={`max-w-[75%] px-3 py-2 rounded-lg shadow-sm ${
          type === 'user'
            ? 'bg-[#005c4b] text-white rounded-br-none'
            : 'bg-[#202c33] text-[#e9edef] rounded-tl-none'
        }`}
      >
        <p className="break-words text-[0.875rem] leading-[1.3rem]">{text}</p>
      </div>
    </div>
  )
}
