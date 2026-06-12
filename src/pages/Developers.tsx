import { motion } from 'motion/react'
import { Code2, Terminal, BookOpen } from 'lucide-react'

const Developers = () => {
  return (
    <div className="w-full flex flex-col items-center pt-24 px-6 max-w-5xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#5E6470] mb-4 tracking-tight text-center"
      >
        Build with RIVR
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg text-[#5E6470] opacity-80 mb-16 text-center max-w-2xl"
      >
        Integrate fluid asset streaming into your dApp. Explore our SDKs, APIs, and smart contract documentation.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-[rgba(30,50,90,0.8)] text-white p-8 rounded-[2rem] flex flex-col gap-6"
        >
          <Terminal className="w-8 h-8 opacity-80" />
          <h3 className="text-2xl font-normal">Quick Start</h3>
          <div className="bg-black/30 p-4 rounded-xl font-mono text-sm opacity-90">
            npm install @rivr/sdk
          </div>
          <p className="opacity-80">Get up and running in minutes with our comprehensive TypeScript SDK.</p>
        </motion.div>

        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white/40 backdrop-blur-xl border border-white/20 p-6 rounded-[2rem] flex items-center gap-4 cursor-pointer hover:bg-white/50 transition-colors"
          >
            <BookOpen className="w-6 h-6 text-[rgba(30,50,90,0.8)]" />
            <div>
              <h4 className="text-lg font-normal text-[rgba(30,50,90,0.9)]">Documentation</h4>
              <p className="text-sm text-[rgba(30,50,90,0.6)]">Read the core concepts</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/40 backdrop-blur-xl border border-white/20 p-6 rounded-[2rem] flex items-center gap-4 cursor-pointer hover:bg-white/50 transition-colors"
          >
            <Code2 className="w-6 h-6 text-[rgba(30,50,90,0.8)]" />
            <div>
              <h4 className="text-lg font-normal text-[rgba(30,50,90,0.9)]">Smart Contracts</h4>
              <p className="text-sm text-[rgba(30,50,90,0.6)]">View audited code on GitHub</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Developers
