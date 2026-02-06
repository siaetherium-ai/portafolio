import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, Sparkles, User } from 'lucide-react'
import { Button } from '../ui/Button'

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{role: 'user'|'ai', text: string}[]>([
    { role: 'ai', text: "Hello! I'm Héctor's AI assistant. Ask me anything about his skills, projects, or experience." }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return
    
    const userMsg = input
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setInput('')
    setIsTyping(true)

    // Simulate AI response logic
    setTimeout(() => {
        let response = "I can tell you more about that if you contact Héctor directly!"
        const lower = userMsg.toLowerCase()
        
        if (lower.includes('skill') || lower.includes('stack')) {
            response = "Héctor specializes in the React ecosystem, specifically Next.js, TypeScript, Tailwind, and Supabase. He is also proficient in Node.js and building full-stack applications."
        } else if (lower.includes('contact') || lower.includes('email') || lower.includes('hire')) {
            response = "You can reach Héctor at mendezhectorn@gmail.com or via LinkedIn. He is currently open to new opportunities!"
        } else if (lower.includes('project') || lower.includes('work')) {
            response = "He has built over 50 projects! Check out the 'Projects' section above to see his latest work with Quantum architectures."
        } else if (lower.includes('experience')) {
            response = "Héctor has experience as a Full-Stack Freelancer and has also worked as a Technical Trainer at Alorica."
        }

        setMessages(prev => [...prev, { role: 'ai', text: response }])
        setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-[350px] sm:w-[400px] h-[500px] bg-[#0A0A0F]/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/20 rounded-lg border border-cyan-500/30">
                        <Bot size={20} className="text-cyan-400" />
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-sm">Nexus AI</h3>
                        <div className="flex items-center gap-1 text-[10px] text-green-400">
                            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Online
                        </div>
                    </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                    <X size={20} />
                </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((m, i) => (
                    <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'ai' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-purple-500/20 text-purple-400'}`}>
                            {m.role === 'ai' ? <Bot size={16}/> : <User size={16}/>}
                        </div>
                        <div className={`p-3 rounded-2xl text-sm max-w-[80%] ${
                            m.role === 'ai' 
                                ? 'bg-white/5 text-gray-200 rounded-tl-none border border-white/5' 
                                : 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white rounded-tr-none shadow-lg'
                        }`}>
                            {m.text}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                            <Bot size={16}/>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"/>
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"/>
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"/>
                        </div>
                    </div>
                )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
                <form 
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-2"
                >
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask something..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        variant="gradient"
                        disabled={!input.trim()}
                        className="rounded-xl w-10 h-10"
                    >
                        <Send size={16} />
                    </Button>
                </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 shadow-[0_0_30px_rgba(0,219,222,0.4)] flex items-center justify-center text-white relative z-50 border-2 border-white/20"
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
        {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
        )}
      </motion.button>
    </div>
  )
}