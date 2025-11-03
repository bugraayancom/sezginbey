export default function TypingIndicator() {
  return (
    <div className="flex justify-start items-start gap-2">
      <img
        src="/kilcik-avatar.jpg"
        alt="Sezgin Bey"
        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
      />
      <div className="bg-[#202c33] rounded-lg rounded-tl-none px-4 py-3 flex items-center gap-1 shadow-sm">
        <span className="w-2 h-2 bg-[#8696a0] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 bg-[#8696a0] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 bg-[#8696a0] rounded-full animate-bounce"></span>
      </div>
    </div>
  )
}
