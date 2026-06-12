import { motion } from 'motion/react'
import { Activity, Shield, Coins, Zap } from 'lucide-react'

const partners = [
  { name: 'Aave', icon: Activity, desc: 'Lending pool integration' },
  { name: 'Uniswap', icon: Zap, desc: 'Automated market making' },
  { name: 'Chainlink', icon: Shield, desc: 'Decentralized price feeds' },
  { name: 'Maker', icon: Coins, desc: 'Collateralized debt positions' },
]

const Ecosystem = () => {
  return (
    <div className="w-full flex flex-col items-center pt-24 px-6 max-w-6xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#5E6470] mb-4 tracking-tight text-center"
      >
        Ecosystem Partners
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg text-[#5E6470] opacity-80 mb-16 text-center max-w-2xl"
      >
        RIVR seamlessly integrates with top-tier protocols to maximize your asset liquidity and yield generation capabilities across the DeFi landscape.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {partners.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
            className="bg-white/40 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem] hover:bg-white/50 transition-colors flex flex-col items-start gap-4"
          >
            <div className="bg-[rgba(30,50,90,0.05)] w-14 h-14 rounded-full flex items-center justify-center">
              <p.icon className="w-6 h-6 text-[rgba(30,50,90,0.8)]" />
            </div>
            <h3 className="text-2xl font-normal text-[rgba(30,50,90,0.9)]">{p.name}</h3>
            <p className="text-[rgba(30,50,90,0.6)]">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Ecosystem
